"use client";

import { motion } from "framer-motion";
import { PawIcon, WhatsAppIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui/button-styles";
import { EASE_OUT, useMotionPrefs } from "@/hooks/useMotionPrefs";
import { formatMxn } from "@/lib/format";
import { buildDogShareMessage, buildWhatsAppShareUrl } from "@/lib/share";
import type { Donation } from "@/types";

interface PaymentCelebrationProps {
  dogName: string;
  donation: Donation;
  onDone: () => void;
}

const COLORS = ["text-brand-500", "text-coral-400", "text-cafe-700", "text-coral-300"];
const PIECES = 22;

/** Posición/tiempos "aleatorios" pero deterministas (evita diferencias entre renders). */
function pseudo(index: number, salt: number): number {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

/** Celebración al confirmarse el pago: lluvia de huellitas y confeti. */
export function PaymentCelebration({ dogName, donation, onDone }: PaymentCelebrationProps) {
  const { reduced } = useMotionPrefs();

  const share = () => {
    const url = buildWhatsAppShareUrl(buildDogShareMessage(dogName), `${window.location.origin}/lomitos/${donation.dogSlug}`);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative text-center">
      {reduced ? null : (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-6 h-0">
          {Array.from({ length: PIECES }, (_, index) => {
            const left = `${Math.round(pseudo(index, 1) * 100)}%`;
            const size = 14 + Math.round(pseudo(index, 2) * 18);
            const duration = 2.4 + pseudo(index, 3) * 2;
            const delay = pseudo(index, 4) * 0.8;
            const spin = (pseudo(index, 5) - 0.5) * 540;
            const isPaw = index % 2 === 0;
            const color = COLORS[index % COLORS.length] ?? COLORS[0];
            return (
              <motion.span
                key={index}
                className={`absolute top-0 ${color}`}
                style={{ left }}
                initial={{ y: -10, opacity: 0, rotate: 0 }}
                animate={{ y: 460, opacity: [0, 1, 1, 0], rotate: spin }}
                transition={{ duration, delay, ease: "easeIn" }}
              >
                {isPaw ? (
                  <PawIcon width={size} height={size} />
                ) : (
                  <span
                    className="block rounded-[3px] bg-current"
                    style={{ width: size * 0.45, height: size * 0.8 }}
                  />
                )}
              </motion.span>
            );
          })}
        </div>
      )}

      <div role="status" aria-live="polite" className="relative space-y-5">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 14 }}
          className="mx-auto flex size-24 items-center justify-center rounded-full bg-brand-600 text-white"
          aria-hidden
        >
          <PawIcon width={50} height={50} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: EASE_OUT }}
        >
          <p className="font-display text-3xl font-semibold">
            ¡Ya eres padrino de {dogName}!
          </p>
          <p className="mt-2 text-lg text-cafe-600">
            Tu donativo de <strong className="text-cafe-900">{formatMxn(donation.amountMxn)}</strong>{" "}
            ya llegó. Su barra se actualizó y apareces en su lista de padrinos
            {donation.sponsorName ? ` como ${donation.sponsorName}` : ""}. ¡Gracias! 🐾
          </p>
        </motion.div>

        <div className="flex flex-col gap-3">
          <button type="button" onClick={share} className={buttonStyles("secondary", "lg", "w-full")}>
            <WhatsAppIcon width={22} height={22} />
            Compártelo por WhatsApp
          </button>
          <button type="button" onClick={onDone} className={buttonStyles("primary", "lg", "w-full")}>
            Ver a {dogName}
          </button>
        </div>
      </div>
    </div>
  );
}
