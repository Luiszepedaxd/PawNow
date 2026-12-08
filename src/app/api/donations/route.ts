import { NextResponse } from "next/server";
import { MAX_AMOUNT_MXN, MIN_AMOUNT_MXN, normalizeSponsorName } from "@/lib/donation-rules";
import { normalizePhone } from "@/lib/phone";
import { QR_EXPIRATION_SECONDS, createCodiPush, createCodiQr } from "@/lib/pey";
import { isGoalReached } from "@/lib/progress";
import { sb, supabaseConfigured } from "@/lib/supabase";

export const runtime = "nodejs";

const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

/**
 * POST /api/donations  { dogSlug, amount, sponsorName?, phoneNumber? }
 *   sin phoneNumber -> { id, status, qrImageUrl, expiresAt, amount }            (CoDi QR)
 *   con phoneNumber -> { id, status, method: "push", expiresAt, amount }        (push CoDi al celular)
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const slug = body?.dogSlug;
  const amount = body?.amount;

  if (typeof slug !== "string" || !/^[a-z0-9-]{1,60}$/.test(slug)) {
    return fail(400, "dogSlug inválido.");
  }
  if (
    typeof amount !== "number" ||
    !Number.isInteger(amount) ||
    amount < MIN_AMOUNT_MXN ||
    amount > MAX_AMOUNT_MXN
  ) {
    return fail(400, `amount debe ser un entero entre ${MIN_AMOUNT_MXN} y ${MAX_AMOUNT_MXN}.`);
  }
  const sponsorName =
    typeof body?.sponsorName === "string" ? normalizeSponsorName(body.sponsorName) : undefined;

  // El celular es opcional (activa el push); si viene, debe ser de 10 dígitos. No se guarda ni se loguea.
  const phoneRaw = body?.phoneNumber;
  const wantsPush = phoneRaw !== undefined && phoneRaw !== null && phoneRaw !== "";
  const phone = wantsPush && typeof phoneRaw === "string" ? normalizePhone(phoneRaw) : null;
  if (wantsPush && !phone) return fail(400, "phoneNumber debe ser un celular de 10 dígitos.");

  if (!process.env.PEY_API_KEY || !supabaseConfigured()) {
    return fail(503, "Los donativos aún no están configurados.");
  }

  try {
    const [dog] = await sb<{ id: string; name: string }[]>(
      `dogs?select=id,name&slug=eq.${slug}&is_active=eq.true`,
    );
    if (!dog) return fail(404, "Lomito no encontrado.");

    const [progress] = await sb<{ raised: number; goal_amount: number }[]>(
      `dog_progress?select=raised,goal_amount&id=eq.${dog.id}`,
    );
    if (progress && isGoalReached(Number(progress.raised), Number(progress.goal_amount))) {
      return fail(409, "Este lomito ya cumplió su meta.");
    }

    const [donation] = await sb<{ id: string }[]>("donations", {
      method: "POST",
      returning: true,
      body: { dog_id: dog.id, amount, sponsor_name: sponsorName ?? null },
    });
    if (!donation) throw new Error("No se pudo crear la donación.");

    // Concepto: máx. 40 caracteres; sin acentos para que ningún banco lo rechace.
    const charge = {
      amount,
      concept: `PawNow ${dog.name}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").slice(0, 40),
      numRef: String(1 + Math.floor(Math.random() * 9_999_999)),
      metadata: { donationId: donation.id, dogSlug: slug },
    };
    let chargeId: string;
    let qrImage: string | null = null;
    try {
      if (phone) {
        // Push: la persona acepta el cobro en la app de su banco. El webhook trae este transactionId.
        chargeId = (await createCodiPush({ ...charge, phoneNumber: phone })).transactionId;
      } else {
        const qr = await createCodiQr(charge);
        if (!qr.qrImage) throw new Error("pey no regresó la imagen del QR.");
        chargeId = qr.id;
        qrImage = qr.qrImage;
      }
      if (!chargeId) throw new Error("pey no regresó el id del cobro.");
    } catch (error) {
      // Sin cobro no hay nada que pagar: cierra la donación y avisa (nunca se simula).
      await sb(`donations?id=eq.${donation.id}`, { method: "PATCH", body: { status: "failed" } });
      console.error(phone ? "pey: no se pudo crear el push" : "pey: no se pudo crear el QR", error);
      return fail(502, "No se pudo generar el cobro CoDi. Intenta de nuevo.");
    }

    await sb(`donations?id=eq.${donation.id}`, {
      method: "PATCH",
      body: { pey_charge_id: chargeId },
    });

    return NextResponse.json(
      {
        id: donation.id,
        status: "pending",
        amount,
        ...(qrImage ? { qrImageUrl: `data:image/png;base64,${qrImage}` } : { method: "push" }),
        expiresAt: new Date(Date.now() + QR_EXPIRATION_SECONDS * 1000).toISOString(),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/donations", error);
    return fail(500, "Error interno.");
  }
}
