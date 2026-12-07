"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EASE_OUT, useMotionPrefs } from "@/hooks/useMotionPrefs";
import { formatMxn } from "@/lib/format";
import { getProgressPercent } from "@/lib/progress";

interface ProgressBarProps {
  raisedMxn: number;
  goalMxn: number;
  /** Texto para lectores de pantalla, ej. "Meta de Canela". */
  label: string;
  size?: "sm" | "lg";
  /** Muestra "$320 / meta $800" arriba de la barra. */
  showAmounts?: boolean;
}

/** Barra de meta: se llena con easing al entrar en pantalla y cada vez que sube. */
export function ProgressBar({
  raisedMxn,
  goalMxn,
  label,
  size = "sm",
  showAmounts = true,
}: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const { reduced } = useMotionPrefs();
  const percent = getProgressPercent(raisedMxn, goalMxn);

  return (
    <div ref={ref}>
      {showAmounts ? (
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <motion.span
            key={raisedMxn}
            initial={reduced ? false : { scale: 1.22 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className={`origin-left font-display font-semibold text-cafe-900 ${
              size === "lg" ? "text-4xl" : "text-xl"
            }`}
          >
            {formatMxn(raisedMxn)}
          </motion.span>
          <span className="text-sm font-semibold text-cafe-600">
            de {formatMxn(goalMxn)}
          </span>
        </div>
      ) : null}

      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={goalMxn}
        aria-valuenow={Math.min(raisedMxn, goalMxn)}
        aria-valuetext={`${formatMxn(raisedMxn)} de ${formatMxn(goalMxn)} (${percent}%)`}
        className={`w-full overflow-hidden rounded-full bg-cream-200 ring-1 ring-cafe-900/20 ${
          size === "lg" ? "h-5" : "h-3.5"
        }`}
      >
        <motion.div
          className="h-full rounded-full bg-linear-to-r from-coral-400 to-brand-500"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${percent}%` : 0 }}
          transition={{ duration: reduced ? 0 : 1.4, ease: EASE_OUT }}
        />
      </div>

      <p className="mt-1.5 text-sm font-bold text-cafe-700">
        {percent}% de la meta
      </p>
    </div>
  );
}
