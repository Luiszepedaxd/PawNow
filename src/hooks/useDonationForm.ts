"use client";

import { useState } from "react";
import type { AmountSelection, CreateDonationInput } from "@/types";
import {
  normalizeSponsorName,
  parseAmountInput,
  validateAmount,
} from "@/lib/donation-rules";

const DEFAULT_SELECTION: AmountSelection = 50;

export interface DonationForm {
  selection: AmountSelection;
  customRaw: string;
  sponsorName: string;
  /** Monto resultante (null si el monto libre está vacío o es inválido). */
  amount: number | null;
  /** Error visible del monto (solo después de intentar enviar). */
  amountError: string | null;
  selectPreset: (amount: number) => void;
  selectCustom: () => void;
  setCustomRaw: (raw: string) => void;
  setSponsorName: (name: string) => void;
  /** Valida y regresa el input listo para el API, o null si hay errores. */
  buildInput: (dogSlug: string) => CreateDonationInput | null;
}

/** Estado y validación del formulario de donación (sin nada visual). */
export function useDonationForm(): DonationForm {
  const [selection, setSelection] = useState<AmountSelection>(DEFAULT_SELECTION);
  const [customRaw, setCustomRawState] = useState("");
  const [sponsorName, setSponsorName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const amount = selection === "custom" ? parseAmountInput(customRaw) : selection;
  const amountError = submitted ? validateAmount(amount) : null;

  const buildInput = (dogSlug: string): CreateDonationInput | null => {
    setSubmitted(true);
    if (amount === null || validateAmount(amount) !== null) return null;
    const name = normalizeSponsorName(sponsorName);
    return {
      dogSlug,
      amountMxn: amount,
      ...(name ? { sponsorName: name } : {}),
    };
  };

  return {
    selection,
    customRaw,
    sponsorName,
    amount,
    amountError,
    selectPreset: (value) => {
      setSelection(value);
      setSubmitted(false);
    },
    selectCustom: () => {
      setSelection("custom");
      setSubmitted(false);
    },
    setCustomRaw: (raw) => {
      // Solo dígitos; el monto se muestra limpio mientras escribe.
      setCustomRawState(raw.replace(/[^\d]/g, "").slice(0, 6));
      setSubmitted(false);
    },
    setSponsorName,
    buildInput,
  };
}
