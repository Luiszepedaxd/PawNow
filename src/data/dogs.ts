import type { Dog } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  LOMITOS DE PAWNOW
 * ─────────────────────────────────────────────────────────────────────────
 *  Para cambiar o agregar lomitos:
 *    1. Sube sus fotos a Supabase Storage (bucket público `dogs`).
 *    2. Reemplaza o agrega objetos en este arreglo con la URL pública.
 *
 *  - `slug` es la URL del perfil (/lomitos/<slug>): minúsculas, sin acentos.
 *  - `photos[0]` es la portada y debe tener `alt` descriptivo.
 *  - `raisedMxn` es lo recaudado a la fecha (en pesos).
 *  - `rescuerSlug` es la rescatista que lo cuida (src/data/rescuers.ts).
 *  - `completed: true` = rescate completado (meta juntada); sale en el perfil de
 *    la rescatista, no en el inicio, y ya no recibe donativos.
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
    rescuerSlug: "mariana",
    updates: [
      { date: "2026-11-10", title: "Rescatada", detail: "La encontramos afuera de una panadería, empapadita por la lluvia.", photo: { src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/canela-3.webp", alt: "Canela de pie en un patio con macetas y papel picado." } },
      { date: "2026-11-18", title: "Consulta veterinaria", detail: "Revisión general: está sana, solo un poco flaquita." },
      { date: "2026-12-01", title: "En cuidado", detail: "Vive en el patio de la rescatista mientras le buscamos familia.", photo: { src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/canela-2.webp", alt: "Canela recostada en el sillón." } },
    ],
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
    rescuerSlug: "mariana",
    updates: [
      { date: "2026-11-12", title: "Rescatado", detail: "Llegó con una patita lastimada." },
      { date: "2026-11-27", title: "Consulta y radiografías", detail: "Las radiografías confirman que necesita cirugía en la patita.", photo: { src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/don-frijol-1.webp", alt: "Don Frijol descansando en el pasto de un parque." } },
      { date: "2026-12-03", title: "En tratamiento", detail: "Con medicina para el dolor mientras juntamos lo de su cirugía." },
    ],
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
    rescuerSlug: "mariana",
    updates: [
      { date: "2026-11-15", title: "Rescatado", detail: "Llegó en una caja de zapatos con su camada." },
      { date: "2026-12-02", title: "Primera vacuna y desparasitación", detail: "Ya recibió su primera vacuna y su desparasitante." },
    ],
  },

  /* ------------------------- Lomitos nuevos ------------------------- */
  {
    slug: "chilaquil",
    name: "Chilaquil",
    sex: "macho",
    ageLabel: "2 años",
    sizeLabel: "Mediano",
    tagline: "Negro, con manchitas de chile y un drama digno de telenovela.",
    story: [
      "Chilaquil vivía en la banqueta de la esquina y se sabía de memoria a qué hora pasaba el de los tamales. Un día siguió a la rescatista hasta su casa y ya no hubo manera de sacarlo.",
      "Es juguetón, chismoso y experto en pedir cariño con la patita. Su truco favorito es aventarse de panza para arriba y quedarse así hasta que le rasques.",
      "Su meta es su esterilización y ponerse al día con sus vacunas, para que siga correteando sano por el patio.",
    ],
    photos: [
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/chilaquil-1.webp",
        alt: "Chilaquil, un perro criollo negro con manchas café en el pecho y las patas, sentado en una banqueta frente a una pared amarilla y turquesa.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/chilaquil-2.webp",
        alt: "Chilaquil acostado de panza para arriba sobre un tapete de colores en un patio con macetas, sonriendo con la lengua de fuera.",
      },
    ],
    goal: { title: "Esterilización y vacunas", amountMxn: 1000 },
    raisedMxn: 400,
    sponsors: [
      { id: "5eed0000-0000-4000-8000-000000000036", name: "Toño", amountMxn: 40 },
      { id: "5eed0000-0000-4000-8000-000000000035", name: "Vero", amountMxn: 60 },
      { id: "5eed0000-0000-4000-8000-000000000034", name: "Familia Castro", amountMxn: 70 },
      { id: "5eed0000-0000-4000-8000-000000000033", name: "Padrino anónimo", amountMxn: 50 },
      { id: "5eed0000-0000-4000-8000-000000000032", name: "Jorge M.", amountMxn: 80 },
      { id: "5eed0000-0000-4000-8000-000000000031", name: "Lupita R.", amountMxn: 100 },
    ],
    rescuerSlug: "mariana",
    updates: [
      { date: "2026-11-20", title: "Rescatado", detail: "Siguió a la rescatista hasta su casa y ya no se quiso ir." },
      { date: "2026-11-30", title: "Consulta veterinaria", detail: "Revisión general: todo en orden." },
    ],
  },
  {
    slug: "nube",
    name: "Nube",
    sex: "hembra",
    ageLabel: "1 año",
    sizeLabel: "Mediana",
    tagline: "Blanquita, esponjosa y con un ojo azul y otro café.",
    story: [
      "Nube apareció temblando debajo de un coche, flaquita y con el pelaje hecho nudos. Le pusimos Nube porque, ya bañadita, parece bolita de algodón.",
      "Es curiosa y un poquito tímida con los desconocidos, pero con quien le gana la confianza se vuelve puro amor. Le encanta perseguir mariposas en el jardín.",
      "Su meta es su tratamiento de la piel y una buena tanda de croquetas para que su pelaje vuelva a verse como nube de verdad.",
    ],
    photos: [
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/nube-1.webp",
        alt: "Nube, una perrita criolla blanca y esponjosa con un ojo azul y otro café, recostada sobre un tapete de colores bajo papel picado.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/nube-2.webp",
        alt: "Nube sentada en el pasto de un jardín lleno de flores, mirando curiosa a una mariposa.",
      },
    ],
    goal: { title: "Tratamiento de piel y croquetas", amountMxn: 1500 },
    raisedMxn: 900,
    sponsors: [
      { id: "5eed0000-0000-4000-8000-000000000046", name: "Mónica", amountMxn: 50 },
      { id: "5eed0000-0000-4000-8000-000000000045", name: "Dany", amountMxn: 100 },
      { id: "5eed0000-0000-4000-8000-000000000044", name: "Padrino anónimo", amountMxn: 100 },
      { id: "5eed0000-0000-4000-8000-000000000043", name: "Paco", amountMxn: 150 },
      { id: "5eed0000-0000-4000-8000-000000000042", name: "Claudia S.", amountMxn: 200 },
      { id: "5eed0000-0000-4000-8000-000000000041", name: "Los Ramírez", amountMxn: 300 },
    ],
    rescuerSlug: "mariana",
    updates: [
      { date: "2026-11-18", title: "Rescatada", detail: "La encontramos temblando debajo de un coche." },
      { date: "2026-12-01", title: "En tratamiento", detail: "Tratamiento para la piel y buena alimentación." },
    ],
  },
  {
    slug: "tamal",
    name: "Tamal",
    sex: "macho",
    ageLabel: "8 meses",
    sizeLabel: "Chiquito",
    tagline: "Chaparrito, panzón y con orejas de radar.",
    story: [
      "Tamal andaba rondando un puesto de tamales, olfateando la olla como si fuera su herencia. El señor del puesto lo bautizó y la rescatista se lo llevó a casa.",
      "Es tragón, dormilón y cabe en una caja de cartón, aunque él cree que es enorme. Cuando se despierta, corre en círculos hasta marearse.",
      "Su meta es sus vacunas de cachorro y su desparasitación, para crecer fuerte y seguir soñando con tamales.",
    ],
    photos: [
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tamal-1.webp",
        alt: "Tamal, un perrito criollo café chocolate, chaparrito y de orejas grandes, sentado en la calle junto a una canasta de tamales.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tamal-2.webp",
        alt: "Tamal dormido hecho bolita dentro de una caja de cartón con una cobija.",
      },
    ],
    goal: { title: "Vacunas de cachorro y desparasitación", amountMxn: 800 },
    raisedMxn: 240,
    sponsors: [
      { id: "5eed0000-0000-4000-8000-000000000055", name: "Beto", amountMxn: 30 },
      { id: "5eed0000-0000-4000-8000-000000000054", name: "Karla", amountMxn: 40 },
      { id: "5eed0000-0000-4000-8000-000000000053", name: "Padrino anónimo", amountMxn: 40 },
      { id: "5eed0000-0000-4000-8000-000000000052", name: "Memo", amountMxn: 50 },
      { id: "5eed0000-0000-4000-8000-000000000051", name: "Sofi", amountMxn: 80 },
    ],
    rescuerSlug: "mariana",
    updates: [
      { date: "2026-11-25", title: "Rescatado", detail: "Andaba rondando un puesto de tamales." },
      { date: "2026-12-04", title: "Consulta veterinaria", detail: "Revisión de cachorro; faltan sus vacunas." },
    ],
  },

  /* ----------------------- Rescates completados ----------------------- */
  {
    slug: "gordita",
    name: "Gordita",
    sex: "hembra",
    ageLabel: "4 años",
    sizeLabel: "Mediana",
    tagline: "Llegó flaquita; hoy tiene sillón propio y familia.",
    story: [
      "Gordita llegó con las costillas marcadas y la mirada triste. Con croquetas, cariño y muchos mimos se puso bonita… y le quedó el nombre.",
      "Entre todos sus padrinos se juntó la meta de su recuperación: revisiones, vitaminas y su esterilización. Ahora duerme en un sillón que ya considera suyo.",
      "Hoy vive con una familia que la consiente todos los días. ¡Gracias, padrinos!",
    ],
    photos: [
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/gordita-1.webp",
        alt: "Gordita, una perrita criolla gris atigrada con collar rojo, sentada en la sala de su nuevo hogar junto a una camita.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/gordita-2.webp",
        alt: "Gordita recostada en un sillón beige junto a una cobija de colores, relajada y contenta.",
      },
    ],
    goal: { title: "Recuperación y esterilización", amountMxn: 1600 },
    raisedMxn: 1600,
    sponsors: [
      { id: "5eed0000-0000-4000-8000-000000000067", name: "Andrea M.", amountMxn: 150 },
      { id: "5eed0000-0000-4000-8000-000000000066", name: "Fer", amountMxn: 150 },
      { id: "5eed0000-0000-4000-8000-000000000065", name: "Padrino anónimo", amountMxn: 150 },
      { id: "5eed0000-0000-4000-8000-000000000064", name: "Diana", amountMxn: 200 },
      { id: "5eed0000-0000-4000-8000-000000000063", name: "Tía Chela", amountMxn: 250 },
      { id: "5eed0000-0000-4000-8000-000000000062", name: "Roberto G.", amountMxn: 300 },
      { id: "5eed0000-0000-4000-8000-000000000061", name: "Familia Torres", amountMxn: 400 },
    ],
    rescuerSlug: "mariana",
    completed: true,
    outcome: "Adoptada · ya tiene familia",
    updates: [
      { date: "2026-07-20", title: "Rescatada", detail: "Llegó flaquita, con las costillas marcadas." },
      { date: "2026-08-05", title: "Consulta y vitaminas", detail: "Empezó su recuperación con buena comida y vitaminas." },
      { date: "2026-08-28", title: "Esterilizada", detail: "Cirugía de esterilización sin complicaciones." },
      { date: "2026-09-06", title: "Adoptada", detail: "Ya tiene familia y su propio sillón.", photo: { src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/gordita-1.webp", alt: "Gordita sentada en la sala de su nuevo hogar." } },
    ],
  },
  {
    slug: "pancho",
    name: "Pancho",
    sex: "macho",
    ageLabel: "3 años",
    sizeLabel: "Grande",
    tagline: "Rey de la pelota y de los paseos en el parque.",
    story: [
      "Pancho vivía en el parque, siempre con una pelota imaginaria en la boca. Tenía una herida en la pata que no sanaba y nadie se había fijado en él.",
      "Sus padrinos juntaron lo de su curación y su recuperación. Ahora tiene casa, patio y sigue siendo el campeón indiscutible de atrapar pelotas.",
      "Fue adoptado por una familia que lo lleva al parque todos los días. ¡Meta cumplida!",
    ],
    photos: [
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/pancho-1.webp",
        alt: "Pancho, un perro criollo color caramelo con el pecho blanco y una oreja doblada, corriendo feliz por el pasto de un parque.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/pancho-2.webp",
        alt: "Pancho sentado en un camino de tierra del parque junto a una pelota de tenis verde, sonriendo.",
      },
    ],
    goal: { title: "Curación de su patita", amountMxn: 2000 },
    raisedMxn: 2000,
    sponsors: [
      { id: "5eed0000-0000-4000-8000-000000000077", name: "Nay", amountMxn: 100 },
      { id: "5eed0000-0000-4000-8000-000000000076", name: "Lalo", amountMxn: 150 },
      { id: "5eed0000-0000-4000-8000-000000000075", name: "Padrino anónimo", amountMxn: 250 },
      { id: "5eed0000-0000-4000-8000-000000000074", name: "Carlos V.", amountMxn: 300 },
      { id: "5eed0000-0000-4000-8000-000000000073", name: "Pepe", amountMxn: 300 },
      { id: "5eed0000-0000-4000-8000-000000000072", name: "Lupita G.", amountMxn: 400 },
      { id: "5eed0000-0000-4000-8000-000000000071", name: "Los Ortiz", amountMxn: 500 },
    ],
    rescuerSlug: "mariana",
    completed: true,
    outcome: "Adoptado · ya tiene familia",
    updates: [
      { date: "2026-06-15", title: "Rescatado", detail: "Vivía en el parque con una herida en la pata." },
      { date: "2026-07-02", title: "Curación de su patita", detail: "Limpieza, antibiótico y curaciones hasta sanar." },
      { date: "2026-08-01", title: "Adoptado", detail: "Ahora tiene casa, patio y muchas pelotas.", photo: { src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/pancho-1.webp", alt: "Pancho corriendo feliz por el pasto de un parque." } },
    ],
  },
  {
    slug: "concha",
    name: "Concha",
    sex: "hembra",
    ageLabel: "6 años",
    sizeLabel: "Chiquita",
    tagline: "Greñuda, orgullosa y con carita de abuelita.",
    story: [
      "Concha andaba por el mercado, greñuda y desconfiada. Costó ganársela, pero cuando confía es puro amor y no se despega ni para dormir.",
      "Su meta era su baño, su corte de pelo y una revisión veterinaria completa. Se juntó entre varios padrinos que se enamoraron de su carita.",
      "Hoy tiene un hogar donde la peinan, la apapachan y le dan su lugar en la cama. ¡Gracias por hacerla posible!",
    ],
    photos: [
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/concha-1.webp",
        alt: "Concha, una perrita criolla greñuda color trigo, sentada en un patio con bugambilias rosas y una pared azul.",
      },
      {
        src: "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/concha-2.webp",
        alt: "Concha acostada sobre un petate mordiendo un juguete de cuerda de colores, frente a una pared azul con bugambilias.",
      },
    ],
    goal: { title: "Baño, corte y revisión veterinaria", amountMxn: 1100 },
    raisedMxn: 1100,
    sponsors: [
      { id: "5eed0000-0000-4000-8000-000000000086", name: "Vero", amountMxn: 100 },
      { id: "5eed0000-0000-4000-8000-000000000085", name: "Padrino anónimo", amountMxn: 100 },
      { id: "5eed0000-0000-4000-8000-000000000084", name: "Jorge M.", amountMxn: 150 },
      { id: "5eed0000-0000-4000-8000-000000000083", name: "Mich", amountMxn: 200 },
      { id: "5eed0000-0000-4000-8000-000000000082", name: "Sofía G.", amountMxn: 250 },
      { id: "5eed0000-0000-4000-8000-000000000081", name: "Familia Ruiz", amountMxn: 300 },
    ],
    rescuerSlug: "mariana",
    completed: true,
    outcome: "Adoptada · ya tiene familia",
    updates: [
      { date: "2026-08-20", title: "Rescatada", detail: "Andaba por el mercado, greñuda y desconfiada." },
      { date: "2026-09-12", title: "Baño, corte y revisión", detail: "Baño, corte de pelo y revisión veterinaria completa." },
      { date: "2026-10-03", title: "Adoptada", detail: "Hoy tiene un hogar donde la apapachan." },
    ],
  },
];

export function getAllDogs(): Dog[] {
  return dogs;
}

export function getDogBySlug(slug: string): Dog | undefined {
  return dogs.find((dog) => dog.slug === slug);
}

/** Lomitos que siguen juntando su meta (los del inicio). */
export function getActiveDogs(): Dog[] {
  return dogs.filter((dog) => !dog.completed);
}
