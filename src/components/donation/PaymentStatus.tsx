"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalIcon, PawIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui/button-styles";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import { formatMxn } from "@/lib/format";
import type { Donation } from "@/types";

interface PaymentStatusProps {
  dogName: string;
  donation: Donation;
  connectionIssue: boolean;
  onCancel: () => void;
}

/** Estado "esperando pago": QR / link de CoDi + animación mientras se consulta el API. */
export function PaymentStatus({
  dogName,
  donation,
  connectionIssue,
  onCancel,
}: PaymentStatusProps) {
  const { reduced } = useMotionPrefs();

  return (
    <div className="space-y-6 text-center">
      <div className="relative mx-auto flex size-24 items-center justify-center" aria-hidden>
        {reduced ? null : (
          <>
            <motion.span
              className="absolute inset-0 rounded-full bg-coral-300/60"
              animate={{ scale: [0.7, 1.25], opacity: [0.8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.span
              className="absolute inset-0 rounded-full bg-coral-300/60"
              animate={{ scale: [0.7, 1.25], opacity: [0.8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 0.9 }}
            />
          </>
        )}
        <motion.span
          className="relative flex size-16 items-center justify-center rounded-full bg-brand-600 text-white"
          animate={reduced ? undefined : { rotate: [-8, 8, -8], y: [0, -4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <PawIcon width={34} height={34} />
        </motion.span>
      </div>

      <div role="status" aria-live="polite">
        <p className="font-display text-2xl font-semibold">
          {donation.method === "push" ? "Revisa tu app del banco y acepta el cobro" : "Esperando tu pago…"}
        </p>
        <p className="mt-1 text-cafe-600">
          {donation.method === "push" ? "Te mandamos el cobro CoDi a tu celular. " : null}
          Donativo de <strong className="text-cafe-900">{formatMxn(donation.amountMxn)}</strong>{" "}
          para {dogName}. Apenas {donation.method === "push" ? "aceptes" : "pagues"}, lo vemos aquí.
        </p>
        {connectionIssue ? (
          <p className="mt-3 rounded-2xl bg-brand-100 p-3 text-sm font-bold text-brand-700">
            Tenemos problemas para confirmar tu pago. Si ya pagaste, tranquilo: seguimos
            intentando.
          </p>
        ) : null}
      </div>

      {donation.paymentUrl ? (
        <a
          href={donation.paymentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles("primary", "lg", "w-full")}
        >
          Pagar con CoDi en mi banco
          <ExternalIcon width={20} height={20} />
          <span className="sr-only">(se abre en otra pestaña)</span>
        </a>
      ) : null}

      {donation.qrImageUrl ? (
        <figure className="mx-auto w-fit">
          <div className="rounded-3xl bg-white p-4 shadow-soft ring-1 ring-cafe-900/10">
            <Image
              src={donation.qrImageUrl}
              alt={`Código QR de CoDi para pagar ${formatMxn(donation.amountMxn)}`}
              width={224}
              height={224}
              unoptimized
              className="size-56"
            />
          </div>
          <figcaption className="mt-3 max-w-xs text-sm text-cafe-600">
            {donation.paymentUrl
              ? "¿Estás en una computadora? Escanea este QR desde la app de tu banco."
              : "Escanea este QR desde la app de tu banco."}
          </figcaption>
        </figure>
      ) : null}

      <button
        type="button"
        onClick={onCancel}
        className={buttonStyles("ghost", "md")}
      >
        {donation.method === "push" ? "¿No te llegó? Cancela y paga con QR" : "Cambiar monto o cancelar"}
      </button>
    </div>
  );
}
