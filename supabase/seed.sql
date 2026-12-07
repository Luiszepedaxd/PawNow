-- PawNow: correr UNA vez en Supabase → SQL Editor (es seguro repetirlo).
-- No recrea las tablas dogs/donations/dog_progress (ya existen).

-- 1) Columna extra: ID de la transacción de pey. Hace idempotente el webhook y
--    permite registrar pagos extra al mismo QR (pey deja pagar un QR varias veces).
alter table public.donations add column if not exists pey_transaction_id text unique;

-- 2) Lomitos de ejemplo (los mismos de src/data/dogs.ts). Sin donativos falsos:
--    la meta arranca en $0 y solo suben pagos confirmados por pey.
insert into public.dogs (slug, name, story, photos, goal_label, goal_amount) values
  ($t$canela$t$, $t$Canela$t$, $t$Canela apareció una tarde de lluvia afuera de una panadería, empapadita y con cara de «¿me regalas un bolillo?». Desde entonces se ganó a todo el barrio… y a la rescatista, que ya no la dejó ir.

Es cariñosa, un poquito dramática y campeona mundial de mover la cola. Le encanta dormir en el sillón (aunque tiene su camita) y perseguir su propia sombra por el patio.

Para que diciembre no se le complique, su meta es juntar las croquetas del mes. Con $800 come bien, feliz y sin hacer berrinche.$t$, array[$t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/canela-1.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/canela-2.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/canela-3.webp$t$], $t$Croquetas de diciembre$t$, 800),
  ($t$don-frijol$t$, $t$Don Frijol$t$, $t$Don Frijol llegó con una patita lastimada y la dignidad intacta. Camina como si fuera el dueño de la colonia y, la verdad, nadie le discute.

Es tranquilo, sabio y fan de las siestas al sol. Eso sí: ya es un lomito de edad y su patita necesita una cirugía para que vuelva a caminar sin dolor.

Su meta es cubrir esa cirugía. Cada aportación lo acerca a volver a pasear por el parque, despacito pero con su paso de caballero.$t$, array[$t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/don-frijol-1.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/don-frijol-2.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/don-frijol-3.webp$t$], $t$Cirugía de su patita$t$, 2500),
  ($t$tlacoyo$t$, $t$Tlacoyo$t$, $t$Tlacoyo fue el más chiquito de una camada que llegó a la puerta de la rescatista en una caja de zapatos. Hoy ya se come los zapatos, pero eso es otro tema.

Es juguetón, tropezón y cree que todo lo que se mueve es su amigo. Duerme como bolita y despierta con la energía de mil lomitos.

Para crecer sano necesita sus vacunas y su desparasitación. Con eso estará listo para correr, brincar y seguir destruyendo calcetines.$t$, array[$t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tlacoyo-1.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tlacoyo-2.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tlacoyo-3.webp$t$], $t$Vacunas y desparasitación$t$, 1200)
on conflict (slug) do update set
  name = excluded.name,
  story = excluded.story,
  photos = excluded.photos,
  goal_label = excluded.goal_label,
  goal_amount = excluded.goal_amount;

-- Lomitos nuevos (activos) y rescates completados de Mariana. Sus fotos ya están
-- en Storage (bucket `dogs`). Sus padrinos de demostración: seed-demo-donations.sql.
insert into public.dogs (slug, name, story, photos, goal_label, goal_amount) values
  ($t$chilaquil$t$, $t$Chilaquil$t$, $t$Chilaquil vivía en la banqueta de la esquina y se sabía de memoria a qué hora pasaba el de los tamales. Un día siguió a la rescatista hasta su casa y ya no hubo manera de sacarlo.

Es juguetón, chismoso y experto en pedir cariño con la patita. Su truco favorito es aventarse de panza para arriba y quedarse así hasta que le rasques.

Su meta es su esterilización y ponerse al día con sus vacunas, para que siga correteando sano por el patio.$t$, array[$t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/chilaquil-1.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/chilaquil-2.webp$t$], $t$Esterilización y vacunas$t$, 1000),
  ($t$nube$t$, $t$Nube$t$, $t$Nube apareció temblando debajo de un coche, flaquita y con el pelaje hecho nudos. Le pusimos Nube porque, ya bañadita, parece bolita de algodón.

Es curiosa y un poquito tímida con los desconocidos, pero con quien le gana la confianza se vuelve puro amor. Le encanta perseguir mariposas en el jardín.

Su meta es su tratamiento de la piel y una buena tanda de croquetas para que su pelaje vuelva a verse como nube de verdad.$t$, array[$t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/nube-1.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/nube-2.webp$t$], $t$Tratamiento de piel y croquetas$t$, 1500),
  ($t$tamal$t$, $t$Tamal$t$, $t$Tamal andaba rondando un puesto de tamales, olfateando la olla como si fuera su herencia. El señor del puesto lo bautizó y la rescatista se lo llevó a casa.

Es tragón, dormilón y cabe en una caja de cartón, aunque él cree que es enorme. Cuando se despierta, corre en círculos hasta marearse.

Su meta es sus vacunas de cachorro y su desparasitación, para crecer fuerte y seguir soñando con tamales.$t$, array[$t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tamal-1.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/tamal-2.webp$t$], $t$Vacunas de cachorro y desparasitación$t$, 800),
  ($t$gordita$t$, $t$Gordita$t$, $t$Gordita llegó con las costillas marcadas y la mirada triste. Con croquetas, cariño y muchos mimos se puso bonita… y le quedó el nombre.

Entre todos sus padrinos se juntó la meta de su recuperación: revisiones, vitaminas y su esterilización. Ahora duerme en un sillón que ya considera suyo.

Hoy vive con una familia que la consiente todos los días. ¡Gracias, padrinos!$t$, array[$t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/gordita-1.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/gordita-2.webp$t$], $t$Recuperación y esterilización$t$, 1600),
  ($t$pancho$t$, $t$Pancho$t$, $t$Pancho vivía en el parque, siempre con una pelota imaginaria en la boca. Tenía una herida en la pata que no sanaba y nadie se había fijado en él.

Sus padrinos juntaron lo de su curación y su recuperación. Ahora tiene casa, patio y sigue siendo el campeón indiscutible de atrapar pelotas.

Fue adoptado por una familia que lo lleva al parque todos los días. ¡Meta cumplida!$t$, array[$t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/pancho-1.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/pancho-2.webp$t$], $t$Curación de su patita$t$, 2000),
  ($t$concha$t$, $t$Concha$t$, $t$Concha andaba por el mercado, greñuda y desconfiada. Costó ganársela, pero cuando confía es puro amor y no se despega ni para dormir.

Su meta era su baño, su corte de pelo y una revisión veterinaria completa. Se juntó entre varios padrinos que se enamoraron de su carita.

Hoy tiene un hogar donde la peinan, la apapachan y le dan su lugar en la cama. ¡Gracias por hacerla posible!$t$, array[$t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/concha-1.webp$t$, $t$https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/dogs/concha-2.webp$t$], $t$Baño, corte y revisión veterinaria$t$, 1100)
on conflict (slug) do update set
  name = excluded.name,
  story = excluded.story,
  photos = excluded.photos,
  goal_label = excluded.goal_label,
  goal_amount = excluded.goal_amount;
