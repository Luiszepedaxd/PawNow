import type { TransparencyEntry, VetClinic } from "@/types";

const STORAGE = "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs";

/**
 * Veterinarias aliadas certificadas. Nombres inventados (no son negocios reales).
 * De la cédula profesional solo guardamos los últimos dígitos.
 */
export const vetClinics: VetClinic[] = [
  {
    slug: "luna-de-barro",
    name: "Veterinaria Luna de Barro",
    neighborhood: "Coyoacán, CDMX",
    vetName: "MVZ Daniela Cruz",
    cedulaMasked: "••••821",
  },
  {
    slug: "el-nopalito",
    name: "Clínica Veterinaria El Nopalito",
    neighborhood: "Narvarte, CDMX",
    vetName: "MVZ Marco Elizondo",
    cedulaMasked: "••••406",
  },
  {
    slug: "sol-de-patio",
    name: "Veterinaria Sol de Patio",
    neighborhood: "Portales, CDMX",
    vetName: "MVZ Paula Ríos",
    cedulaMasked: "••••153",
  },
];

/**
 * Gastos comprobados con factura (CFDI) de una veterinaria aliada.
 * Reglas: los rescates completados suman exactamente su meta; los activos
 * nunca gastan más de lo que llevan recaudado.
 */
export const transparency: { entries: TransparencyEntry[] } = {
  entries: [
    // Lomitos activos
    {
      id: "g-canela-1",
      date: "2026-11-22",
      concept: "Costal de croquetas (20 kg)",
      amountMxn: 250,
      dogSlug: "canela",
      clinicSlug: "el-nopalito",
      cfdi: { start: "5D9E", end: "2B70" },
      evidence: {
        src: `${STORAGE}/canela-2.webp`,
        alt: "Canela recostada en el sillón sobre una cobija de colores.",
      },
    },
    {
      id: "g-don-frijol-1",
      date: "2026-11-27",
      concept: "Consulta y radiografías de la patita",
      amountMxn: 650,
      dogSlug: "don-frijol",
      clinicSlug: "luna-de-barro",
      cfdi: { start: "3F2A", end: "9C71" },
      evidence: {
        src: `${STORAGE}/recibo-radiografias.webp`,
        alt: "Ticket de Veterinaria Luna de Barro: consulta general $250 y radiografías $400, total $650, con folio CFDI enmascarado.",
      },
    },
    {
      id: "g-tlacoyo-1",
      date: "2026-12-02",
      concept: "Primera vacuna y desparasitante",
      amountMxn: 450,
      dogSlug: "tlacoyo",
      clinicSlug: "el-nopalito",
      cfdi: { start: "8B14", end: "D0A3" },
      evidence: {
        src: `${STORAGE}/recibo-vacunas.webp`,
        alt: "Factura de Clínica Veterinaria El Nopalito: vacuna múltiple $250 y desparasitante $200, total $450, con folio CFDI enmascarado.",
      },
    },
    {
      id: "g-chilaquil-1",
      date: "2026-11-30",
      concept: "Consulta general y desparasitante",
      amountMxn: 300,
      dogSlug: "chilaquil",
      clinicSlug: "sol-de-patio",
      cfdi: { start: "C41D", end: "7E58" },
      evidence: {
        src: `${STORAGE}/chilaquil-1.webp`,
        alt: "Chilaquil sentado en una banqueta frente a una pared amarilla y turquesa.",
      },
    },
    {
      id: "g-nube-1",
      date: "2026-12-01",
      concept: "Consulta dermatológica y medicamento para la piel",
      amountMxn: 550,
      dogSlug: "nube",
      clinicSlug: "luna-de-barro",
      cfdi: { start: "1A6F", end: "B392" },
      evidence: {
        src: `${STORAGE}/vet-revision.webp`,
        alt: "Veterinaria con bata blanca revisando con estetoscopio a un lomito rescatado sobre la mesa de exploración.",
      },
    },
    {
      id: "g-tamal-1",
      date: "2026-12-04",
      concept: "Desparasitante de cachorro",
      amountMxn: 150,
      dogSlug: "tamal",
      clinicSlug: "el-nopalito",
      cfdi: { start: "E07B", end: "4C1A" },
      evidence: {
        src: `${STORAGE}/tamal-1.webp`,
        alt: "Tamal sentado en la calle junto a una canasta de tamales.",
      },
    },
    // Rescates completados (suman exactamente la meta)
    {
      id: "g-gordita-1",
      date: "2026-08-28",
      concept: "Cirugía de esterilización, consulta y vitaminas",
      amountMxn: 1600,
      dogSlug: "gordita",
      clinicSlug: "sol-de-patio",
      cfdi: { start: "A7C3", end: "5E20" },
      evidence: {
        src: `${STORAGE}/recibo-esterilizacion.webp`,
        alt: "Factura de Veterinaria Sol de Patio: cirugía de esterilización $1,150 y consulta y vitaminas $450, total $1,600, con folio CFDI enmascarado.",
      },
    },
    {
      id: "g-pancho-1",
      date: "2026-07-02",
      concept: "Curaciones y antibiótico para su patita",
      amountMxn: 800,
      dogSlug: "pancho",
      clinicSlug: "luna-de-barro",
      cfdi: { start: "2C8A", end: "D514" },
      evidence: {
        src: `${STORAGE}/pancho-2.webp`,
        alt: "Pancho sentado en un camino de tierra del parque junto a una pelota de tenis.",
      },
    },
    {
      id: "g-pancho-2",
      date: "2026-07-24",
      concept: "Estudios y revisión de seguimiento",
      amountMxn: 1200,
      dogSlug: "pancho",
      clinicSlug: "luna-de-barro",
      cfdi: { start: "6B5E", end: "0A93" },
      evidence: {
        src: `${STORAGE}/pancho-1.webp`,
        alt: "Pancho corriendo feliz por el pasto de un parque.",
      },
    },
    {
      id: "g-concha-1",
      date: "2026-09-12",
      concept: "Baño, corte de pelo y revisión veterinaria",
      amountMxn: 1100,
      dogSlug: "concha",
      clinicSlug: "el-nopalito",
      cfdi: { start: "F4D2", end: "8B61" },
      evidence: {
        src: `${STORAGE}/concha-1.webp`,
        alt: "Concha sentada en un patio con bugambilias rosas y una pared azul.",
      },
    },
  ],
};

export function getClinicBySlug(slug: string): VetClinic | undefined {
  return vetClinics.find((clinic) => clinic.slug === slug);
}

/** "3F2A…9C71" */
export function formatCfdi({ start, end }: TransparencyEntry["cfdi"]): string {
  return `${start}…${end}`;
}
