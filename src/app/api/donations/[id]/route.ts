import { NextResponse } from "next/server";
import { applyPayment } from "@/lib/donations-server";
import { QR_EXPIRATION_SECONDS, getQrTransactions, getTransaction, isPushChargeId } from "@/lib/pey";
import { sb } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** Margen para que llegue el webhook de un pago hecho justo antes de que venza el QR. */
const GRACE_MS = 60_000;

interface Row {
  id: string;
  status: "pending" | "paid" | "failed" | "expired";
  amount: number;
  created_at: string;
  pey_charge_id: string | null;
}

/** GET /api/donations/[id] -> { id, status, amount, expiresAt }. Nunca devuelve secretos. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ error: "id inválido." }, { status: 400 });

  try {
    const select = `donations?select=id,status,amount,created_at,pey_charge_id&id=eq.${id}`;
    let [row] = await sb<Row[]>(select);
    if (!row) return NextResponse.json({ error: "No encontrada." }, { status: 404 });

    const age = Date.now() - Date.parse(row.created_at);

    // Respaldo del webhook: de vez en cuando (≈1 de cada 5 consultas, para no
    // saturar a pey) pregunta a pey si el QR ya se pagó. El webhook sigue siendo
    // la vía principal; esto solo cubre que no esté registrado o que se retrase.
    if (row.status === "pending" && row.pey_charge_id && age > 20_000 && Math.random() < 0.2) {
      try {
        const txs = isPushChargeId(row.pey_charge_id)
          ? [await getTransaction(row.pey_charge_id)]
          : await getQrTransactions(row.pey_charge_id);
        const paid = txs.filter((t) => t.status === "PAID");
        for (const t of paid) {
          await applyPayment({
            chargeId: row.pey_charge_id,
            transactionId: t.id,
            amount: t.amount,
            datePaid: t.datePaid ?? Math.floor(Date.now() / 1000),
          });
        }
        if (paid.length > 0) [row] = (await sb<Row[]>(select)) as [Row];
      } catch (error) {
        console.error("conciliación con pey falló", error);
      }
    }

    let status = row.status;
    // pey no tiene estatus "expired": lo derivamos de la vigencia del QR.
    if (status === "pending" && age > QR_EXPIRATION_SECONDS * 1000 + GRACE_MS) status = "expired";

    return NextResponse.json({
      id: row.id,
      status,
      amount: Number(row.amount),
      expiresAt: new Date(Date.parse(row.created_at) + QR_EXPIRATION_SECONDS * 1000).toISOString(),
    });
  } catch (error) {
    console.error("GET /api/donations/[id]", error);
    return NextResponse.json({ error: "Error interno." }, { status: 500 });
  }
}
