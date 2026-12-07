"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CreateDonationInput, Donation } from "@/types";
import type { DonationService } from "@/services";
import { describeDonationError } from "@/lib/donation-errors";
import { usePaymentStatus } from "./usePaymentStatus";

export type DonationPhase =
  | "idle"
  | "creating"
  | "awaiting"
  | "paid"
  | "expired"
  | "failed"
  | "error";

export interface DonationFlow {
  /** false cuando NEXT_PUBLIC_API_URL no está definida. */
  isAvailable: boolean;
  phase: DonationPhase;
  donation: Donation | null;
  /** Mensaje de error amable (solo cuando phase === "error"). */
  error: string | null;
  /** true si llevamos varios intentos seguidos sin poder consultar el estatus. */
  connectionIssue: boolean;
  start: (input: CreateDonationInput) => Promise<void>;
  reset: () => void;
}

interface Options {
  onPaid?: (donation: Donation) => void;
}

/**
 * Orquesta todo el flujo de una donación: crear el cobro, esperar el pago y
 * avisar cuando se confirma. No toca la interfaz: solo expone estado y acciones.
 */
export function useDonation(
  service: DonationService | null,
  options: Options = {},
): DonationFlow {
  const [donation, setDonation] = useState<Donation | null>(null);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const controllerRef = useRef<AbortController | null>(null);
  const busyRef = useRef(false);

  const { status, connectionIssue } = usePaymentStatus(donation, service, {
    ...(options.onPaid ? { onPaid: options.onPaid } : {}),
  });

  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  const start = useCallback(
    async (input: CreateDonationInput) => {
      if (busyRef.current) return;
      if (!service) {
        setError("Los donativos todavía no están disponibles.");
        return;
      }
      busyRef.current = true;
      setCreating(true);
      setError(null);

      const controller = new AbortController();
      controllerRef.current = controller;

      try {
        const created = await service.createDonation(input, controller.signal);
        if (controller.signal.aborted) return;
        setDonation(created);
      } catch (cause) {
        if (controller.signal.aborted) return;
        setError(describeDonationError(cause));
      } finally {
        busyRef.current = false;
        setCreating(false);
      }
    },
    [service],
  );

  const reset = useCallback(() => {
    controllerRef.current?.abort();
    busyRef.current = false;
    setDonation(null);
    setCreating(false);
    setError(null);
  }, []);

  let phase: DonationPhase = "idle";
  if (creating) phase = "creating";
  else if (donation) {
    phase =
      status === "paid"
        ? "paid"
        : status === "expired"
          ? "expired"
          : status === "failed"
            ? "failed"
            : "awaiting";
  } else if (error) phase = "error";

  return {
    isAvailable: service !== null,
    phase,
    donation,
    error,
    connectionIssue,
    start,
    reset,
  };
}
