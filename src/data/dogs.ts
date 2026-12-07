import type { Dog } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  LOMITOS DE PAWNOW
 * ─────────────────────────────────────────────────────────────────────────
 *  Los 3 lomitos de abajo son DE EJEMPLO (isExample: true). Para poner los
 *  reales:
 *    1. Sube sus fotos a /public/dogs/ (jpg, png, webp o svg).
 *    2. Reemplaza o agrega objetos en este arreglo.
 *    3. Quita `isExample: true` para que desaparezca la etiqueta "Ejemplo".
 *
 *  - `slug` es la URL del perfil (/lomitos/<slug>): minúsculas, sin acentos.
 *  - `photos[0]` es la portada y debe tener `alt` descriptivo.
 *  - `raisedMxn` es lo recaudado a la fecha (en pesos).
 * ─────────────────────────────────────────────────────────────────────────
 */
export const dogs: Dog[] = [
  {
    slug: "canela",
    name: "Canela",
    sex: "hembra",
    ageLabel: "3 años",
    sizeLabel: "Mediana",
    tagline: "Experta en poner ojitos cuando suena una bolsa de croquetas.",
    story: [
      "Canela apareció una tarde de lluvia afuera de una panadería, con cara de «¿me regalas un bolillo?». Desde entonces se ganó a todo el barrio… y a la rescatista, que ya no la dejó ir.",
      "Es cariñosa, un poquito dramática y campeona mundial de mover la cola. Le encanta dormir en el sillón (aunque tiene su camita) y perseguir su propia sombra por el patio.",
      "Para que diciembre no se le complique, su meta es juntar las croquetas del mes. Con $800 come bien, feliz y sin hacer berrinche.",
    ],
    photos: [
      {
        src: "/dogs/canela-1.svg",
        alt: "Ilustración de ejemplo de Canela, una perrita color canela con orejas caídas y lengüita de fuera.",
      },
      {
        src: "/dogs/canela-2.svg",
        alt: "Ilustración de ejemplo de Canela con un huesito de juguete.",
      },
      {
        src: "/dogs/canela-3.svg",
        alt: "Ilustración de ejemplo de Canela con las orejas levantadas, atenta.",
      },
    ],
    goal: { title: "Croquetas de diciembre", amountMxn: 800 },
    raisedMxn: 320,
    sponsors: [
      { id: "canela-1", name: "Ana P.", amountMxn: 100 },
      { id: "canela-2", name: "Familia Ruiz", amountMxn: 100 },
      { id: "canela-3", name: "Lalo", amountMxn: 50 },
      { id: "canela-4", name: "Padrino anónimo", amountMxn: 50 },
      { id: "canela-5", name: "Mich", amountMxn: 20 },
    ],
    isExample: true,
  },
  {
    slug: "don-frijol",
    name: "Don Frijol",
    sex: "macho",
    ageLabel: "7 años",
    sizeLabel: "Grande",
    tagline: "Señor de pocas palabras y muchísimo corazón.",
    story: [
      "Don Frijol llegó con una patita lastimada y la dignidad intacta. Camina como si fuera el dueño de la colonia y, la verdad, nadie le discute.",
      "Es tranquilo, sabio y fan de las siestas al sol. Eso sí: ya es un lomito de edad y su patita necesita una cirugía para que vuelva a caminar sin dolor.",
      "Su meta es cubrir esa cirugía. Cada aportación lo acerca a volver a pasear por el parque con su paso de caballero.",
    ],
    photos: [
      {
        src: "/dogs/don-frijol-1.svg",
        alt: "Ilustración de ejemplo de Don Frijol, un perro grande de pelaje café oscuro con cara serena.",
      },
      {
        src: "/dogs/don-frijol-2.svg",
        alt: "Ilustración de ejemplo de Don Frijol descansando con un huesito.",
      },
      {
        src: "/dogs/don-frijol-3.svg",
        alt: "Ilustración de ejemplo de Don Frijol con las orejas hacia arriba.",
      },
    ],
    goal: { title: "Cirugía de su patita", amountMxn: 2500 },
    raisedMxn: 1150,
    sponsors: [
      { id: "frijol-1", name: "Roberto G.", amountMxn: 500 },
      { id: "frijol-2", name: "Tía Chela", amountMxn: 300 },
      { id: "frijol-3", name: "Diana", amountMxn: 200 },
      { id: "frijol-4", name: "Padrino anónimo", amountMxn: 100 },
      { id: "frijol-5", name: "Pepe", amountMxn: 50 },
    ],
    isExample: true,
  },
  {
    slug: "tlacoyo",
    name: "Tlacoyo",
    sex: "macho",
    ageLabel: "4 meses",
    sizeLabel: "Chiquito (por ahora)",
    tagline: "Cachorro chaparrito, panzón y con cero sentido del espacio personal.",
    story: [
      "Tlacoyo fue el más pequeño de una camada que llegó a la puerta de la rescatista en una caja de zapatos. Hoy ya se come los zapatos, pero eso es otro tema.",
      "Es juguetón, tropezón y cree que todo lo que se mueve es su amigo. Duerme como bolita y despierta con la energía de mil lomitos.",
      "Para crecer sano necesita sus vacunas y su desparasitación. Con eso estará listo para correr, brincar y seguir destruyendo calcetines.",
    ],
    photos: [
      {
        src: "/dogs/tlacoyo-1.svg",
        alt: "Ilustración de ejemplo de Tlacoyo, un cachorro color crema con una mancha café en el ojo.",
      },
      {
        src: "/dogs/tlacoyo-2.svg",
        alt: "Ilustración de ejemplo de Tlacoyo jugando con un huesito.",
      },
      {
        src: "/dogs/tlacoyo-3.svg",
        alt: "Ilustración de ejemplo de Tlacoyo con las orejas levantadas y mirada curiosa.",
      },
    ],
    goal: { title: "Vacunas y desparasitación", amountMxn: 1200 },
    raisedMxn: 900,
    sponsors: [
      { id: "tlacoyo-1", name: "Sofi", amountMxn: 300 },
      { id: "tlacoyo-2", name: "Los Hernández", amountMxn: 200 },
      { id: "tlacoyo-3", name: "Memo", amountMxn: 100 },
      { id: "tlacoyo-4", name: "Padrino anónimo", amountMxn: 100 },
      { id: "tlacoyo-5", name: "Karla", amountMxn: 100 },
      { id: "tlacoyo-6", name: "Beto", amountMxn: 50 },
      { id: "tlacoyo-7", name: "Nay", amountMxn: 50 },
    ],
    isExample: true,
  },
];

export function getAllDogs(): Dog[] {
  return dogs;
}

export function getDogBySlug(slug: string): Dog | undefined {
  return dogs.find((dog) => dog.slug === slug);
}
