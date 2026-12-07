"use client";

import { useCallback, useState } from "react";
import type { Dog, Sponsor } from "@/types";
import { ANONYMOUS_SPONSOR_NAME } from "@/lib/donation-rules";
import { getProgressPercent, isGoalReached } from "@/lib/progress";

export interface DogProgress {
  raisedMxn: number;
  goalMxn: number;
  percent: number;
  goalReached: boolean;
  sponsors: Sponsor[];
  /** Id del padrino recién agregado (para resaltarlo en la lista). */
  latestSponsorId: string | null;
  /** Suma un donativo confirmado a la barra y a la lista de padrinos. */
  registerPaidDonation: (
    donationId: string,
    amountMxn: number,
    sponsorName?: string,
  ) => void;
}

interface LiveState {
  raisedMxn: number;
  sponsors: Sponsor[];
  latestSponsorId: string | null;
}

/**
 * Estado vivo de la meta de un lomito. Parte de los datos de dogs.ts y se
 * actualiza cuando un pago se confirma. Si algún día el backend te da el total
 * real, este es el único lugar que cambiaría.
 */
export function useDogProgress(dog: Dog): DogProgress {
  const [state, setState] = useState<LiveState>({
    raisedMxn: dog.raisedMxn,
    sponsors: dog.sponsors,
    latestSponsorId: null,
  });

  const registerPaidDonation = useCallback(
    (donationId: string, amountMxn: number, sponsorName?: string) => {
      const sponsorId = `live-${donationId}`;
      setState((current) => {
        // Si el mismo pago se reporta dos veces, no se suma dos veces.
        if (current.sponsors.some((sponsor) => sponsor.id === sponsorId)) {
          return current;
        }
        return {
          raisedMxn: current.raisedMxn + amountMxn,
          sponsors: [
            {
              id: sponsorId,
              name: sponsorName ?? ANONYMOUS_SPONSOR_NAME,
              amountMxn,
            },
            ...current.sponsors,
          ],
          latestSponsorId: sponsorId,
        };
      });
    },
    [],
  );

  return {
    raisedMxn: state.raisedMxn,
    goalMxn: dog.goal.amountMxn,
    percent: getProgressPercent(state.raisedMxn, dog.goal.amountMxn),
    goalReached: isGoalReached(state.raisedMxn, dog.goal.amountMxn),
    sponsors: state.sponsors,
    latestSponsorId: state.latestSponsorId,
    registerPaidDonation,
  };
}
