/**
 * Cliente mínimo del API de pey (solo servidor).
 * Fuente: https://docs.pey.mx/openapi.json y https://docs.pey.mx/llms.txt
 *   - Base: https://api.pey.mx (no hay sandbox: prueba con $0.01)
 *   - Auth: Authorization: Bearer <PEY_API_KEY>
 *   - POST /codi/qr                    -> 201 { id (IDC de Banxico), qrString, qrImage? }
 *   - GET  /transaction/codi/qr/{idc}  -> { items: [{ id, status: PENDING|PAID, amount, datePaid? }], nextToken }
 *   - POST /codi/pn                    -> 200 { transactionId (ULID), codiId } (push al celular;
 *       https://docs.pey.mx/en/docs/api/create-push-notification/). Webhook: codi.pn.payment_received.
 *   - GET  /transaction/{id}           -> { id, status: PENDING|PAID, amount, datePaid? } (para el push)
 */

const PEY_API = "https://api.pey.mx";

/** Vigencia del QR (pey exige 0 o >= 360 s). Nunca 0: un QR sin expiración se podría pagar siempre. */
export const QR_EXPIRATION_SECONDS = 900;

export interface PeyQr {
  id: string;
  qrString: string;
  qrImage: string | null;
}

export interface PeyQrTransaction {
  id: string;
  status: "PENDING" | "PAID";
  amount: number;
  datePaid?: number;
}

async function pey<T>(path: string, init: RequestInit = {}): Promise<T> {
  const key = process.env.PEY_API_KEY?.trim();
  if (!key) throw new Error("PEY_API_KEY no está configurada.");
  const response = await fetch(`${PEY_API}${path}`, {
    cache: "no-store",
    ...init,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    // El cuerpo de error de pey es { error: { message, type, requestId } }: sin secretos.
    const text = await response.text().catch(() => "");
    throw new Error(`pey ${path} respondió ${response.status}: ${text.slice(0, 300)}`);
  }
  return (await response.json()) as T;
}

export function createCodiQr(input: {
  amount: number;
  concept: string;
  numRef: string;
  metadata: Record<string, string | number>;
}): Promise<PeyQr> {
  const bankAccountId = process.env.PEY_BANK_ACCOUNT_ID?.trim();
  return pey<PeyQr>("/codi/qr", {
    method: "POST",
    body: JSON.stringify({
      ...input,
      expiration: QR_EXPIRATION_SECONDS,
      generateImage: true,
      ...(bankAccountId ? { bankAccountId } : {}),
    }),
  });
}

/** Primera página (20, las más nuevas): sobra para un QR de un solo uso. */
export async function getQrTransactions(idc: string): Promise<PeyQrTransaction[]> {
  const data = await pey<{ items?: PeyQrTransaction[] }>(
    `/transaction/codi/qr/${encodeURIComponent(idc)}`,
  );
  return data.items ?? [];
}

/** Push CoDi: pey manda el cobro a la app del banco del celular `phoneNumber` (10 dígitos). */
export function createCodiPush(input: {
  amount: number;
  phoneNumber: string;
  concept: string;
  numRef: string;
  metadata: Record<string, string | number>;
}): Promise<{ transactionId: string; codiId?: string }> {
  const bankAccountId = process.env.PEY_BANK_ACCOUNT_ID?.trim();
  return pey("/codi/pn", {
    method: "POST",
    body: JSON.stringify({
      ...input,
      expiration: QR_EXPIRATION_SECONDS,
      ...(bankAccountId ? { bankAccountId } : {}),
    }),
  });
}

/**
 * El push no tiene IDC: guardamos su transactionId (ULID, 26 caracteres) como
 * pey_charge_id. El IDC de un QR mide 10, así que el largo los distingue.
 * ponytail: evita una columna nueva en la tabla; si hay más métodos, mejor una columna `method`.
 */
export const isPushChargeId = (chargeId: string) => /^[0-9A-Z]{26}$/.test(chargeId);

export function getTransaction(id: string): Promise<PeyQrTransaction> {
  return pey<PeyQrTransaction>(`/transaction/${encodeURIComponent(id)}`);
}
