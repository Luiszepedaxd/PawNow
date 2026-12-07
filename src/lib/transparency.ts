import type { Dog, TransparencyEntry } from "@/types";

export interface TransparencyRow extends TransparencyEntry {
  dogName?: string;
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
      return dogName ? { ...entry, dogName } : { ...entry };
    });
}

export function sumEntries(entries: TransparencyEntry[]): number {
  return entries.reduce((total, entry) => total + entry.amountMxn, 0);
}
