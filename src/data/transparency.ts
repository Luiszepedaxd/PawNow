import type { TransparencyEntry } from "@/types";

/**
 * Registro público de en qué se usó el dinero.
 * Los movimientos de abajo son DE EJEMPLO: reemplázalos con los reales
 * (uno por gasto) y pon `isExample` en false.
 */
export const transparency: { isExample: boolean; entries: TransparencyEntry[] } = {
  isExample: true,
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
