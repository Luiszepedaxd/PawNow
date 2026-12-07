import type { RescuerProfile } from "@/types";

/**
 * Sección "Sobre la rescatista". Edita el texto y cambia la foto
 * (/public/rescuer/rescuer.svg → tu foto) y quita `isExample`.
 */
export const rescuer: RescuerProfile = {
  name: "Mariana",
  headline: "Rescata desde su patio, con más amor que presupuesto.",
  paragraphs: [
    "Este texto es un ejemplo: aquí cuenta quién eres, desde cuándo rescatas y cuántos lomitos han pasado por tu casa.",
    "Platica cómo empezó todo (casi siempre es con «solo lo cuido unos días»), qué gastos tienes cada mes y por qué decidiste abrir PawNow.",
    "Mientras más cercana y honesta sea esta sección, más confianza vas a generar con tus padrinos.",
  ],
  photo: {
    src: "/rescuer/rescuer.svg",
    alt: "Ilustración de ejemplo de la rescatista abrazando a un lomito.",
  },
  isExample: true,
};
