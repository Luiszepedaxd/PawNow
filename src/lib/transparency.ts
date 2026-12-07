import { getClinicBySlug } from "@/data/transparency";
import type { Dog, TransparencyEntry, VetClinic } from "@/types";

export interface TransparencyRow extends TransparencyEntry {
  dogName?: string;
  clinic?: VetClinic;
}

/** Recaudado, gastado comprobado y disponible por lomito. */
export interface DogLedger {
  slug: string;
  name: string;
  completed: boolean;
  raisedMxn: number;
  spentMxn: number;
  availableMxn: number;
}

export function buildDogLedgers(dogs: Dog[], entries: TransparencyEntry[]): DogLedger[] {
  return dogs.map((dog) => {
    const spentMxn = sumEntries(entries.filter((entry) => entry.dogSlug === dog.slug));
    return {
      slug: dog.slug,
      name: dog.name,
      completed: Boolean(dog.completed),
      raisedMxn: dog.raisedMxn,
      spentMxn,
      availableMxn: Math.max(0, dog.raisedMxn - spentMxn),
    };
  });
}

/** Une cada movimiento con el nombre del lomito al que se destinó. */
export function buildTransparencyRows(
  entries: TransparencyEntry[],
  dogs: Dog[],
): TransparencyRow[] {
  const namesBySlug = new Map(dogs.map((dog) => [dog.slug, dog.name]));
  return [...entries]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((entry) => {
      const dogName = entry.dogSlug ? namesBySlug.get(entry.dogSlug) : undefined;
      const clinic = getClinicBySlug(entry.clinicSlug);
      return { ...entry, ...(dogName ? { dogName } : {}), ...(clinic ? { clinic } : {}) };
    });
}

export function sumEntries(entries: TransparencyEntry[]): number {
  return entries.reduce((total, entry) => total + entry.amountMxn, 0);
}
