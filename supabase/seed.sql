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
