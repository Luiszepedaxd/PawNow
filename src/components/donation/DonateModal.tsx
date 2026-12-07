"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "@/components/icons";
import { EASE_OUT } from "@/hooks/useMotionPrefs";
import type { DonationFlow } from "@/hooks/useDonation";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { formatMxn } from "@/lib/format";
import type { Dog } from "@/types";
import { DonateForm } from "./DonateForm";
import { PaymentCelebration } from "./PaymentCelebration";
import { PaymentFailure } from "./PaymentFailure";
import { PaymentStatus } from "./PaymentStatus";

interface DonateModalProps {
  open: boolean;
  dog: Dog;
  flow: DonationFlow;
  onClose: () => void;
}

export function DonateModal({ open, dog, flow, onClose }: DonateModalProps) {
  // El portal solo existe en el navegador (después de hidratar).
  const [container, setContainer] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setContainer(document.body);
  }, []);

  if (!container) return null;

  return createPortal(
    <AnimatePresence>
      {open ? <DonateDialog key="donate-dialog" dog={dog} flow={flow} onClose={onClose} /> : null}
    </AnimatePresence>,
    container,
  );
}

interface DonateDialogProps {
  dog: Dog;
  flow: DonationFlow;
  onClose: () => void;
}

function DonateDialog({ dog, flow, onClose }: DonateDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useFocusTrap(dialogRef, { active: true, onEscape: onClose });

  const { phase, donation } = flow;

  let title = `Apadrina a ${dog.name}`;
  if (phase === "awaiting") title = "Falta un pasito";
  else if (phase === "paid") title = "¡Pago recibido!";
  else if (phase === "expired" || phase === "failed") title = "Pago no completado";

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-cafe-900/65"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto overflow-x-hidden rounded-t-[2rem] bg-cream-50 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-lift outline-none sm:rounded-[2rem]"
        initial={{ opacity: 0, y: 48, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.98 }}
        transition={{ duration: 0.32, ease: EASE_OUT }}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-2xl font-semibold">
              {title}
            </h2>
            {phase === "idle" || phase === "creating" || phase === "error" ? (
              <p className="mt-1 text-cafe-600">
                Meta: {dog.goal.title} · {formatMxn(dog.goal.amountMxn)}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cream-200 text-cafe-900 hover:bg-cream-300"
          >
            <CloseIcon width={22} height={22} />
          </button>
        </div>

        {phase === "awaiting" && donation ? (
          <PaymentStatus
            dogName={dog.name}
            donation={donation}
            connectionIssue={flow.connectionIssue}
            onCancel={flow.reset}
          />
        ) : phase === "paid" && donation ? (
          <PaymentCelebration dogName={dog.name} donation={donation} onDone={onClose} />
        ) : phase === "expired" || phase === "failed" ? (
          <PaymentFailure reason={phase} onRetry={flow.reset} />
        ) : (
          <DonateForm dog={dog} flow={flow} />
        )}
      </motion.div>
    </div>
  );
}
