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
      "Canela apareció una tarde de lluvia afuera de una panadería, empapadita y con cara de «¿me regalas un bolillo?». Desde entonces se ganó a todo el barrio… y a la rescatista, que ya no la dejó ir.",
      "Es cariñosa, un poquito dramática y campeona mundial de mover la cola. Le encanta dormir en el sillón (aunque tiene su camita) y perseguir su propia sombra por el patio.",
      "Para que diciembre no se le complique, su meta es juntar las croquetas del mes. Con $800 come bien, feliz y sin hacer berrinche.",
    ],
    photos: [
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/canela-1.webp",
        alt: "Canela, una perrita criolla color canela con orejas caídas, sentada en una banqueta y sonriendo con la lengüita de fuera.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/canela-2.webp",
        alt: "Canela recostada en el sillón sobre una cobija de colores, con un huesito de juguete rojo entre las patas.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/canela-3.webp",
        alt: "Canela de pie en un patio con macetas y papel picado, mirando atenta a la cámara.",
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
      "Su meta es cubrir esa cirugía. Cada aportación lo acerca a volver a pasear por el parque, despacito pero con su paso de caballero.",
    ],
    photos: [
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/don-frijol-1.webp",
        alt: "Don Frijol, un perro grande de pelaje café oscuro con el hocico canoso, descansando en el pasto de un parque.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/don-frijol-2.webp",
        alt: "Don Frijol dormido sobre una cobija de colores en un patio soleado de mosaico.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/don-frijol-3.webp",
        alt: "Don Frijol sentado como todo un caballero en un camino de tierra del parque, con luz dorada de la tarde.",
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
      "Tlacoyo fue el más chiquito de una camada que llegó a la puerta de la rescatista en una caja de zapatos. Hoy ya se come los zapatos, pero eso es otro tema.",
      "Es juguetón, tropezón y cree que todo lo que se mueve es su amigo. Duerme como bolita y despierta con la energía de mil lomitos.",
      "Para crecer sano necesita sus vacunas y su desparasitación. Con eso estará listo para correr, brincar y seguir destruyendo calcetines.",
    ],
    photos: [
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tlacoyo-1.webp",
        alt: "Tlacoyo, un cachorro color crema con una mancha café en un ojo, sentado en una camita de mimbre.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tlacoyo-2.webp",
        alt: "Tlacoyo jugando en el pasto, con las patitas de enfrente estiradas hacia una cuerda de colores.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tlacoyo-3.webp",
        alt: "Tlacoyo dormido hecho bolita dentro de una caja de cartón.",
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
