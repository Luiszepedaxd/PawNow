import { NextResponse } from "next/server";
import { applyPayment } from "@/lib/donations-server";
import { isPnPayment, isQrPayment, verifyPeyWebhook } from "@/lib/pey-webhook";

export const runtime = "nodejs";

/**
 * Webhook de pey. Se registra en portal.pey.mx → Desarrollador → API key →
 * engrane → URL del webhook (ver README).
 */
export async function POST(request: Request) {
  const secret = process.env.PEY_WEBHOOK_SECRET?.trim();
  if (!secret) return NextResponse.json({ error: "Webhook no configurado." }, { status: 503 });

  // La firma se calcula sobre el cuerpo EXACTO: leer como texto, no como JSON.
  const raw = await request.text();
  const event = verifyPeyWebhook(raw, request.headers, secret);
  if (!event) return NextResponse.json({ error: "Firma inválida." }, { status: 400 });

  // QR: la donación se liga por el IDC (codiQrId). Push: por su transactionId (el que regresó POST /codi/pn).
  // Otros eventos (payment_link…, bank.account…) no nos interesan: 200 para que no reintente.
  const pay = isQrPayment(event)
    ? { chargeId: event.codiQrId, donationId: undefined }
    : isPnPayment(event)
      ? { chargeId: event.transactionId, donationId: event.metadata?.externalMetadata?.donationId }
      : null;
  if (!pay || !event.transactionId || !event.amount || !event.datePaid) {
    return NextResponse.json({ ok: true, ignored: event.type });
  }

  try {
    const known = await applyPayment({
      chargeId: pay.chargeId,
      ...(typeof pay.donationId === "string" ? { donationId: pay.donationId } : {}),
      transactionId: event.transactionId,
      amount: event.amount,
      datePaid: event.datePaid,
    });
    return NextResponse.json({ ok: true, known });
  } catch (error) {
    // 500 → pey puede reintentar (política de reintentos: no documentada).
    console.error("webhook pey", error);
    return NextResponse.json({ error: "Error interno." }, { status: 500 });
  }
}
