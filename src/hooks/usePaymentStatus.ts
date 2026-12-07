"use client";

import { useEffect, useRef, useState } from "react";
import type { Donation, DonationStatus } from "@/types";
import type { DonationService } from "@/services";

export const DEFAULT_POLL_INTERVAL_MS = 3000;
export const DEFAULT_MAX_WAIT_MS = 10 * 60 * 1000;
const MAX_BACKOFF_MS = 15_000;
const FAILURES_BEFORE_WARNING = 3;

interface Options {
  intervalMs?: number;
  /** Tiempo máximo de espera si el API no manda expiresAt. */
  maxWaitMs?: number;
  /** Se llama una sola vez cuando el pago se confirma. */
  onPaid?: (donation: Donation) => void;
}

interface PollResult {
  id: string;
  status: DonationStatus;
  connectionIssue: boolean;
}

/**
 * Consulta GET /donations/{id} cada pocos segundos mientras el pago esté
 * pendiente. Se detiene solo cuando el estatus deja de ser "pending", se vence
 * el tiempo o el componente se desmonta. Si la persona se va a su app del banco
 * y regresa, consulta de inmediato (los navegadores frenan los timers en segundo plano).
 */
export function usePaymentStatus(
  donation: Donation | null,
  service: DonationService | null,
  options: Options = {},
): { status: DonationStatus; connectionIssue: boolean } {
  const {
    intervalMs = DEFAULT_POLL_INTERVAL_MS,
    maxWaitMs = DEFAULT_MAX_WAIT_MS,
    onPaid,
  } = options;

  const [result, setResult] = useState<PollResult | null>(null);

  const onPaidRef = useRef(onPaid);
  useEffect(() => {
    onPaidRef.current = onPaid;
  }, [onPaid]);

  useEffect(() => {
    if (!donation || !service || donation.status !== "pending") return;

    const id = donation.id;
    const expiresAtMs = donation.expiresAt ? Date.parse(donation.expiresAt) : NaN;
    const deadline = Number.isFinite(expiresAtMs)
      ? expiresAtMs
      : Date.now() + maxWaitMs;

    const controller = new AbortController();
    let cancelled = false;
    let failures = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const schedule = (delay: number) => {
      timer = setTimeout(() => {
        void tick();
      }, delay);
    };

    const tick = async (): Promise<void> => {
      if (cancelled) return;

      if (Date.now() > deadline) {
        setResult({ id, status: "expired", connectionIssue: false });
        return;
      }

      try {
        const fresh = await service.getDonation(id, controller.signal);
        if (cancelled) return;
        failures = 0;

        if (fresh.status === "pending") {
          setResult({ id, status: "pending", connectionIssue: false });
          schedule(intervalMs);
          return;
        }

        setResult({ id, status: fresh.status, connectionIssue: false });
        if (fresh.status === "paid") {
          onPaidRef.current?.({ ...donation, ...fresh, status: "paid" });
        }
      } catch {
        if (cancelled) return;
        failures += 1;
        if (failures >= FAILURES_BEFORE_WARNING) {
          setResult({ id, status: "pending", connectionIssue: true });
        }
        schedule(Math.min(intervalMs * (failures + 1), MAX_BACKOFF_MS));
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        clearTimeout(timer);
        void tick();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    schedule(intervalMs);

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [donation, service, intervalMs, maxWaitMs]);

  const current = donation && result && result.id === donation.id ? result : null;

  return {
    status: current?.status ?? donation?.status ?? "pending",
    connectionIssue: current?.connectionIssue ?? false,
  };
}
