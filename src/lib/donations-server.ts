import { SupabaseError, sb } from "@/lib/supabase";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Marca como pagada la donación del QR `chargeId` (IDC de pey). Idempotente y
 * compartida por el webhook y por la conciliación de GET /api/donations/[id].
 *
 *  - Primer pago: pasa la donación a "paid" (aunque ya estuviera "expired"/"failed":
 *    si el dinero llegó, cuenta).
 *  - Otro pago distinto al mismo QR (pey permite pagar un QR varias veces):
 *    inserta una donación extra pagada. pey_transaction_id es unique, así que
 *    reintentos del mismo pago nunca duplican.
 * Devuelve false si el QR no es de ninguna donación nuestra.
 */
export async function applyPayment(p: {
  /** IDC del QR o transactionId del push. */
  chargeId: string;
  /** Solo push: respaldo si la metadata del webhook trae nuestro donationId. */
  donationId?: string;
  transactionId: string;
  amount: number;
  datePaid: number;
}): Promise<boolean> {
  const paid_at = new Date(p.datePaid * 1000).toISOString();
  const find = (filter: string) =>
    sb<{ id: string; dog_id: string; sponsor_name: string | null }[]>(
      `donations?select=id,dog_id,sponsor_name&${filter}`,
    );
  let [donation] = await find(`pey_charge_id=eq.${encodeURIComponent(p.chargeId)}`);
  if (!donation && p.donationId && UUID.test(p.donationId)) [donation] = await find(`id=eq.${p.donationId}`);
  if (!donation) return false;

  const updated = await sb<unknown[]>(`donations?id=eq.${donation.id}&status=neq.paid`, {
    method: "PATCH",
    returning: true,
    body: { status: "paid", paid_at, amount: p.amount, pey_transaction_id: p.transactionId },
  });
  if (updated.length > 0) return true;

  try {
    await sb(`donations`, {
      method: "POST",
      body: {
        dog_id: donation.dog_id,
        sponsor_name: donation.sponsor_name,
        amount: p.amount,
        status: "paid",
        paid_at,
        pey_transaction_id: p.transactionId,
      },
    });
  } catch (error) {
    // 23505 = ese transactionId ya estaba registrado (reintento): todo bien.
    if (!(error instanceof SupabaseError && error.code === "23505")) throw error;
  }
  return true;
}
