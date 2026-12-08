import type {
  CreateDonationInput,
  Donation,
  DonationSnapshot,
  DonationStatus,
} from "@/types";
import { isSafeHttpsUrl, isSafeImageUrl } from "@/lib/safe-url";

/**
 * Contrato que usa la interfaz para cobrar. Los componentes y hooks dependen
 * de ESTA interfaz, no de fetch ni del API: si mañana cambia el backend (o
 * quieres un servicio de pruebas), solo escribes otra implementación.
 */
export interface DonationService {
  createDonation(
    input: CreateDonationInput,
    signal?: AbortSignal,
  ): Promise<Donation>;
  getDonation(id: string, signal?: AbortSignal): Promise<DonationSnapshot>;
}

export type DonationServiceErrorCode = "network" | "http" | "invalid-response";

export class DonationServiceError extends Error {
  readonly code: DonationServiceErrorCode;
  readonly httpStatus?: number;

  constructor(
    code: DonationServiceErrorCode,
    message: string,
    httpStatus?: number,
  ) {
    super(message);
    this.name = "DonationServiceError";
    this.code = code;
    if (httpStatus !== undefined) this.httpStatus = httpStatus;
  }
}

/* ------------------------- Validación de respuestas ------------------------- */

const STATUSES: readonly DonationStatus[] = [
  "pending",
  "paid",
  "expired",
  "failed",
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isStatus(value: unknown): value is DonationStatus {
  return (
    typeof value === "string" && (STATUSES as readonly string[]).includes(value)
  );
}

/** Convierte el JSON del API en un DonationSnapshot (o lanza si no es válido). */
export function parseDonationSnapshot(raw: unknown): DonationSnapshot {
  if (!isRecord(raw)) {
    throw new DonationServiceError(
      "invalid-response",
      "La respuesta del API no es un objeto JSON.",
    );
  }
  const { id, status, paymentUrl, qrImageUrl, method, expiresAt, amount } = raw;

  if (typeof id !== "string" || id.trim() === "") {
    throw new DonationServiceError(
      "invalid-response",
      "La respuesta del API no trae un id de donación.",
    );
  }
  if (!isStatus(status)) {
    throw new DonationServiceError(
      "invalid-response",
      `Estatus de donación desconocido: ${String(status)}`,
    );
  }

  const snapshot: DonationSnapshot = { id, status };
  if (typeof paymentUrl === "string" && isSafeHttpsUrl(paymentUrl)) {
    snapshot.paymentUrl = paymentUrl;
  }
  if (typeof qrImageUrl === "string" && isSafeImageUrl(qrImageUrl)) {
    snapshot.qrImageUrl = qrImageUrl;
  }
  if (method === "push") snapshot.method = "push";
  if (typeof expiresAt === "string" && !Number.isNaN(Date.parse(expiresAt))) {
    snapshot.expiresAt = expiresAt;
  }
  if (typeof amount === "number" && Number.isFinite(amount) && amount > 0) {
    snapshot.amountMxn = amount;
  }
  return snapshot;
}

/* ------------------------- Implementación HTTP ------------------------- */

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

const defaultFetch: FetchLike = (input, init) => fetch(input, init);

/**
 * Habla con tu backend (API Gateway + Lambda):
 *   POST {baseUrl}/donations
 *   GET  {baseUrl}/donations/{id}
 * Ver README para el formato exacto de las peticiones y respuestas.
 */
export class HttpDonationService implements DonationService {
  private readonly baseUrl: string;
  private readonly fetchImpl: FetchLike;

  constructor(baseUrl: string, fetchImpl: FetchLike = defaultFetch) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
    this.fetchImpl = fetchImpl;
  }

  async createDonation(
    input: CreateDonationInput,
    signal?: AbortSignal,
  ): Promise<Donation> {
    const body: Record<string, unknown> = {
      dogSlug: input.dogSlug,
      amount: input.amountMxn,
    };
    if (input.sponsorName) body.sponsorName = input.sponsorName;
    if (input.phoneNumber) body.phoneNumber = input.phoneNumber;

    const json = await this.request("/donations", {
      method: "POST",
      body: JSON.stringify(body),
      ...(signal ? { signal } : {}),
    });
    const snapshot = parseDonationSnapshot(json);

    if (!snapshot.paymentUrl && !snapshot.qrImageUrl && !snapshot.method) {
      throw new DonationServiceError(
        "invalid-response",
        "El API no regresó ni paymentUrl, qrImageUrl ni method.",
      );
    }

    const donation: Donation = {
      ...snapshot,
      dogSlug: input.dogSlug,
      amountMxn: snapshot.amountMxn ?? input.amountMxn,
    };
    if (input.sponsorName) donation.sponsorName = input.sponsorName;
    return donation;
  }

  async getDonation(id: string, signal?: AbortSignal): Promise<DonationSnapshot> {
    const json = await this.request(`/donations/${encodeURIComponent(id)}`, {
      method: "GET",
      cache: "no-store",
      ...(signal ? { signal } : {}),
    });
    return parseDonationSnapshot(json);
  }

  private async request(path: string, init: RequestInit): Promise<unknown> {
    const headers: Record<string, string> = { Accept: "application/json" };
    if (init.body) headers["Content-Type"] = "application/json";

    let response: Response;
    try {
      response = await this.fetchImpl(`${this.baseUrl}${path}`, {
        ...init,
        headers,
      });
    } catch (cause) {
      if (cause instanceof DOMException && cause.name === "AbortError") {
        throw cause;
      }
      throw new DonationServiceError(
        "network",
        "No se pudo conectar con el servidor de donativos.",
      );
    }

    if (!response.ok) {
      throw new DonationServiceError(
        "http",
        `El API respondió con estatus ${response.status}.`,
        response.status,
      );
    }

    try {
      return (await response.json()) as unknown;
    } catch {
      throw new DonationServiceError(
        "invalid-response",
        "El API no regresó un JSON válido.",
      );
    }
  }
}
