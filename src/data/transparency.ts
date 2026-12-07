import type { TransparencyEntry } from "@/types";

/**
 * Registro público de en qué se usó el dinero.
 * Reemplaza los movimientos de abajo con los gastos reales (uno por gasto).
 */
export const transparency: { entries: TransparencyEntry[] } = {
  entries: [
    {
      id: "t-1",
      date: "2026-11-20",
      concept: "Costal de croquetas (20 kg)",
      amountMxn: 780,
      dogSlug: "canela",
    },
    {
      id: "t-2",
      date: "2026-11-27",
      concept: "Consulta y radiografías de la patita",
      amountMxn: 950,
      dogSlug: "don-frijol",
    },
    {
      id: "t-3",
      date: "2026-12-02",
      concept: "Primera vacuna y desparasitante",
      amountMxn: 450,
      dogSlug: "tlacoyo",
    },
  ],
};
