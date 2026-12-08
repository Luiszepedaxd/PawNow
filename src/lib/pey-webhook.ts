import { Webhook } from "standardwebhooks";

/**
 * Evento "codi.qr.payment_received" de pey (https://docs.pey.mx/docs/webhooks/codi/qr/).
 * Los webhooks de pey llevan firma Standard Webhooks
 * (https://docs.pey.mx/docs/webhooks/introduction/): headers webhook-id,
 * webhook-timestamp y webhook-signature, firmados con el secreto whsec_… que
 * el portal muestra al crear el webhook.
 */
export interface QrPaymentEvent {
  type: "codi.qr.payment_received";
  amount: number;
  codiQrId: string;
  transactionId: string;
  /** Unix en segundos. */
  datePaid: number;
}

/**
 * Evento "codi.pn.payment_received" (https://docs.pey.mx/docs/webhooks/codi/pn/):
 * igual que el del QR pero sin codiQrId. `transactionId` es el mismo que regresó
 * POST /codi/pn, y nuestra metadata llega en metadata.externalMetadata.
 */
export interface PnPaymentEvent {
  type: "codi.pn.payment_received";
  amount: number;
  transactionId: string;
  datePaid: number;
  metadata?: { externalMetadata?: { donationId?: unknown } };
}

export type VerifiedEvent = { type: string } & Partial<Omit<QrPaymentEvent, "type">> &
  Partial<Omit<PnPaymentEvent, "type">>;

/** Regresa el evento ya verificado, o null si la firma no es válida. `raw` DEBE ser el cuerpo sin parsear. */
export function verifyPeyWebhook(
  raw: string,
  headers: Headers | Record<string, string>,
  secret: string,
): VerifiedEvent | null {
  const h = headers instanceof Headers ? Object.fromEntries(headers) : headers;
  try {
    const event = new Webhook(secret).verify(raw, h) as VerifiedEvent;
    return typeof event?.type === "string" ? event : null;
  } catch {
    return null;
  }
}

export function isQrPayment(event: VerifiedEvent): event is QrPaymentEvent {
  return (
    event.type === "codi.qr.payment_received" &&
    typeof event.amount === "number" &&
    event.amount > 0 &&
    typeof event.codiQrId === "string" &&
    typeof event.transactionId === "string" &&
    typeof event.datePaid === "number"
  );
}

export function isPnPayment(event: VerifiedEvent): event is PnPaymentEvent {
  return (
    event.type === "codi.pn.payment_received" &&
    typeof event.amount === "number" &&
    event.amount > 0 &&
    typeof event.transactionId === "string" &&
    typeof event.datePaid === "number"
  );
}
