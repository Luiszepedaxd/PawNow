import type { RescuerProfile } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  RESCATISTAS DE PAWNOW
 * ─────────────────────────────────────────────────────────────────────────
 *  Cada rescatista tiene su perfil en /rescatistas/<slug>. Los lomitos se
 *  ligan a ella con `rescuerSlug` en src/data/dogs.ts.
 *  ponytail: datos estáticos por ahora; cuando haya registro de rescatistas,
 *  esto pasa a una tabla `rescuers` en Supabase.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const rescuers: RescuerProfile[] = [
  {
    slug: "mariana",
    name: "Mariana",
    headline: "Rescata desde su patio, con más amor que presupuesto.",
    paragraphs: [
      "Todo empezó con un «solo lo cuido unos días». Ese lomito se quedó, luego llegó otro, y otro, y mi patio se fue llenando de colitas felices.",
      "Hoy cuido a varios lomitos rescatados: les doy de comer, los llevo al veterinario y les busco una familia. Cada mes hay croquetas, vacunas y medicinas que pagar.",
      "Abrí PawNow para que nadie cargue solo con esto. Con tu ayuda, cada lomito tiene quién lo apadrine mientras encuentra su hogar.",
    ],
    // Insignias posibles: "identity" (INE + domicilio) y "civil-association" (asociación civil registrada).
    verifications: ["identity"],
    photo: {
      src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/rescuer.webp",
      alt: "Mariana, la rescatista, abrazando a dos lomitos rescatados en su patio.",
    },
  },
];

export function getRescuerBySlug(slug: string): RescuerProfile | undefined {
  return rescuers.find((rescuer) => rescuer.slug === slug);
}

/** La rescatista destacada en el inicio ("Rescatista del mes"). */
export const rescuerOfTheMonth = rescuers[0]!;
