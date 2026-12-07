import type { RescuerProfile } from "@/types";

/** Sección "Sobre la rescatista". La foto vive en Supabase Storage (bucket dogs). */
export const rescuer: RescuerProfile = {
  name: "Mariana",
  headline: "Rescata desde su patio, con más amor que presupuesto.",
  paragraphs: [
    "Todo empezó con un «solo lo cuido unos días». Ese lomito se quedó, luego llegó otro, y otro, y mi patio se fue llenando de colitas felices.",
    "Hoy cuido a varios lomitos rescatados: les doy de comer, los llevo al veterinario y les busco una familia. Cada mes hay croquetas, vacunas y medicinas que pagar.",
    "Abrí PawNow para que nadie cargue solo con esto. Con tu ayuda, cada lomito tiene quién lo apadrine mientras encuentra su hogar.",
  ],
  photo: {
    src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/rescuer.webp",
    alt: "Mariana, la rescatista, abrazando a dos lomitos rescatados en su patio.",
  },
};
