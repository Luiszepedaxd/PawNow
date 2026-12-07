-- PawNow: padrinos de demostración (donativos "pagados" que NO pasaron por pey).
-- Es seguro repetirlo: cada fila tiene un id fijo y, si ya existe, no se duplica.
-- Se distinguen por pey_charge_id = 'seed-…'. No toca los donativos reales
-- (p. ej. el de $10 de Familia Zepeda).
-- Para quitarlos:  delete from public.donations where pey_charge_id like 'seed-%';

insert into public.donations (id, dog_id, amount, sponsor_name, status, paid_at, created_at, pey_charge_id)
select v.id::uuid, d.id, v.amount, v.sponsor_name, 'paid', v.paid_at::timestamptz, v.paid_at::timestamptz, v.pey_charge_id
from (values
  -- Canela (meta $800)
  ('5eed0000-0000-4000-8000-000000000001', 'canela',    100, 'Andrea M.',        '2026-11-24 18:12:00-06', 'seed-canela-01'),
  ('5eed0000-0000-4000-8000-000000000002', 'canela',     50, 'Familia Ruiz',     '2026-11-27 10:35:00-06', 'seed-canela-02'),
  ('5eed0000-0000-4000-8000-000000000003', 'canela',     80, 'Lalo',             '2026-11-30 20:05:00-06', 'seed-canela-03'),
  ('5eed0000-0000-4000-8000-000000000004', 'canela',     30, null,               '2026-12-02 13:48:00-06', 'seed-canela-04'),
  ('5eed0000-0000-4000-8000-000000000005', 'canela',     50, 'Sofía G.',         '2026-12-04 09:20:00-06', 'seed-canela-05'),
  ('5eed0000-0000-4000-8000-000000000006', 'canela',     20, 'Mich',             '2026-12-05 17:02:00-06', 'seed-canela-06'),
  ('5eed0000-0000-4000-8000-000000000007', 'canela',     40, 'Carlos V.',        '2026-12-06 11:27:00-06', 'seed-canela-07'),
  -- Don Frijol (meta $2,500)
  ('5eed0000-0000-4000-8000-000000000011', 'don-frijol', 250, 'Roberto G.',      '2026-11-23 19:40:00-06', 'seed-don-frijol-01'),
  ('5eed0000-0000-4000-8000-000000000012', 'don-frijol', 150, 'Tía Chela',       '2026-11-26 12:15:00-06', 'seed-don-frijol-02'),
  ('5eed0000-0000-4000-8000-000000000013', 'don-frijol', 200, 'Diana',           '2026-11-29 16:50:00-06', 'seed-don-frijol-03'),
  ('5eed0000-0000-4000-8000-000000000014', 'don-frijol', 100, null,              '2026-12-01 08:30:00-06', 'seed-don-frijol-04'),
  ('5eed0000-0000-4000-8000-000000000015', 'don-frijol',  50, 'Pepe',            '2026-12-03 21:10:00-06', 'seed-don-frijol-05'),
  ('5eed0000-0000-4000-8000-000000000016', 'don-frijol', 120, 'Lupita R.',       '2026-12-05 14:05:00-06', 'seed-don-frijol-06'),
  ('5eed0000-0000-4000-8000-000000000017', 'don-frijol',  20, 'Los Ortiz',       '2026-12-06 18:22:00-06', 'seed-don-frijol-07'),
  -- Tlacoyo (meta $1,200)
  ('5eed0000-0000-4000-8000-000000000021', 'tlacoyo',    200, 'Sofi',            '2026-11-25 15:18:00-06', 'seed-tlacoyo-01'),
  ('5eed0000-0000-4000-8000-000000000022', 'tlacoyo',    150, 'Los Hernández',   '2026-11-28 11:42:00-06', 'seed-tlacoyo-02'),
  ('5eed0000-0000-4000-8000-000000000023', 'tlacoyo',    100, 'Memo',            '2026-12-01 19:33:00-06', 'seed-tlacoyo-03'),
  ('5eed0000-0000-4000-8000-000000000024', 'tlacoyo',     50, null,              '2026-12-03 10:07:00-06', 'seed-tlacoyo-04'),
  ('5eed0000-0000-4000-8000-000000000025', 'tlacoyo',     80, 'Karla',           '2026-12-04 16:55:00-06', 'seed-tlacoyo-05'),
  ('5eed0000-0000-4000-8000-000000000026', 'tlacoyo',     50, 'Beto',            '2026-12-05 12:40:00-06', 'seed-tlacoyo-06'),
  ('5eed0000-0000-4000-8000-000000000027', 'tlacoyo',     30, 'Nay',             '2026-12-06 20:15:00-06', 'seed-tlacoyo-07')
) as v(id, slug, amount, sponsor_name, paid_at, pey_charge_id)
join public.dogs d on d.slug = v.slug
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Lomitos nuevos (activos, parcialmente financiados) y rescates completados
-- (meta al 100%). Igual de seguro repetirlo; la misma línea de arriba los quita.
-- ---------------------------------------------------------------------------
insert into public.donations (id, dog_id, amount, sponsor_name, status, paid_at, created_at, pey_charge_id)
select v.id::uuid, d.id, v.amount, v.sponsor_name, 'paid', v.paid_at::timestamptz, v.paid_at::timestamptz, v.pey_charge_id
from (values
  -- Lomitos nuevos
  -- Chilaquil (meta $1,000)
  ('5eed0000-0000-4000-8000-000000000031', 'chilaquil',   100, 'Lupita R.',       '2026-11-26 17:20:00-06', 'seed-chilaquil-01'),
  ('5eed0000-0000-4000-8000-000000000032', 'chilaquil',    80, 'Jorge M.',        '2026-11-29 12:05:00-06', 'seed-chilaquil-02'),
  ('5eed0000-0000-4000-8000-000000000033', 'chilaquil',    50, null,              '2026-12-01 19:40:00-06', 'seed-chilaquil-03'),
  ('5eed0000-0000-4000-8000-000000000034', 'chilaquil',    70, 'Familia Castro',  '2026-12-03 10:15:00-06', 'seed-chilaquil-04'),
  ('5eed0000-0000-4000-8000-000000000035', 'chilaquil',    60, 'Vero',            '2026-12-05 16:30:00-06', 'seed-chilaquil-05'),
  ('5eed0000-0000-4000-8000-000000000036', 'chilaquil',    40, 'Toño',            '2026-12-06 20:50:00-06', 'seed-chilaquil-06'),
  -- Nube (meta $1,500)
  ('5eed0000-0000-4000-8000-000000000041', 'nube',        300, 'Los Ramírez',     '2026-11-24 11:10:00-06', 'seed-nube-01'),
  ('5eed0000-0000-4000-8000-000000000042', 'nube',        200, 'Claudia S.',      '2026-11-27 18:25:00-06', 'seed-nube-02'),
  ('5eed0000-0000-4000-8000-000000000043', 'nube',        150, 'Paco',            '2026-11-30 09:45:00-06', 'seed-nube-03'),
  ('5eed0000-0000-4000-8000-000000000044', 'nube',        100, null,              '2026-12-02 21:05:00-06', 'seed-nube-04'),
  ('5eed0000-0000-4000-8000-000000000045', 'nube',        100, 'Dany',            '2026-12-04 13:35:00-06', 'seed-nube-05'),
  ('5eed0000-0000-4000-8000-000000000046', 'nube',         50, 'Mónica',          '2026-12-06 08:55:00-06', 'seed-nube-06'),
  -- Tamal (meta $800)
  ('5eed0000-0000-4000-8000-000000000051', 'tamal',        80, 'Sofi',            '2026-11-28 15:30:00-06', 'seed-tamal-01'),
  ('5eed0000-0000-4000-8000-000000000052', 'tamal',        50, 'Memo',            '2026-12-01 11:20:00-06', 'seed-tamal-02'),
  ('5eed0000-0000-4000-8000-000000000053', 'tamal',        40, null,              '2026-12-03 18:10:00-06', 'seed-tamal-03'),
  ('5eed0000-0000-4000-8000-000000000054', 'tamal',        40, 'Karla',           '2026-12-05 10:40:00-06', 'seed-tamal-04'),
  ('5eed0000-0000-4000-8000-000000000055', 'tamal',        30, 'Beto',            '2026-12-06 19:25:00-06', 'seed-tamal-05'),
  -- Rescates completados (meta al 100%)
  -- Gordita (meta $1,600)
  ('5eed0000-0000-4000-8000-000000000061', 'gordita',     400, 'Familia Torres',  '2026-08-12 17:00:00-06', 'seed-gordita-01'),
  ('5eed0000-0000-4000-8000-000000000062', 'gordita',     300, 'Roberto G.',      '2026-08-15 12:30:00-06', 'seed-gordita-02'),
  ('5eed0000-0000-4000-8000-000000000063', 'gordita',     250, 'Tía Chela',       '2026-08-19 19:15:00-06', 'seed-gordita-03'),
  ('5eed0000-0000-4000-8000-000000000064', 'gordita',     200, 'Diana',           '2026-08-23 10:20:00-06', 'seed-gordita-04'),
  ('5eed0000-0000-4000-8000-000000000065', 'gordita',     150, null,              '2026-08-27 16:45:00-06', 'seed-gordita-05'),
  ('5eed0000-0000-4000-8000-000000000066', 'gordita',     150, 'Fer',             '2026-08-30 13:10:00-06', 'seed-gordita-06'),
  ('5eed0000-0000-4000-8000-000000000067', 'gordita',     150, 'Andrea M.',       '2026-09-02 20:05:00-06', 'seed-gordita-07'),
  -- Pancho (meta $2,000)
  ('5eed0000-0000-4000-8000-000000000071', 'pancho',      500, 'Los Ortiz',       '2026-07-05 18:40:00-06', 'seed-pancho-01'),
  ('5eed0000-0000-4000-8000-000000000072', 'pancho',      400, 'Lupita G.',      '2026-07-09 11:25:00-06', 'seed-pancho-02'),
  ('5eed0000-0000-4000-8000-000000000073', 'pancho',      300, 'Pepe',            '2026-07-14 20:10:00-06', 'seed-pancho-03'),
  ('5eed0000-0000-4000-8000-000000000074', 'pancho',      300, 'Carlos V.',       '2026-07-18 09:50:00-06', 'seed-pancho-04'),
  ('5eed0000-0000-4000-8000-000000000075', 'pancho',      250, null,              '2026-07-22 17:35:00-06', 'seed-pancho-05'),
  ('5eed0000-0000-4000-8000-000000000076', 'pancho',      150, 'Lalo',            '2026-07-26 12:15:00-06', 'seed-pancho-06'),
  ('5eed0000-0000-4000-8000-000000000077', 'pancho',      100, 'Nay',             '2026-07-29 19:00:00-06', 'seed-pancho-07'),
  -- Concha (meta $1,100)
  ('5eed0000-0000-4000-8000-000000000081', 'concha',      300, 'Familia Ruiz',    '2026-09-10 16:20:00-06', 'seed-concha-01'),
  ('5eed0000-0000-4000-8000-000000000082', 'concha',      250, 'Sofía G.',        '2026-09-14 10:05:00-06', 'seed-concha-02'),
  ('5eed0000-0000-4000-8000-000000000083', 'concha',      200, 'Mich',            '2026-09-18 19:30:00-06', 'seed-concha-03'),
  ('5eed0000-0000-4000-8000-000000000084', 'concha',      150, 'Jorge M.',        '2026-09-21 13:45:00-06', 'seed-concha-04'),
  ('5eed0000-0000-4000-8000-000000000085', 'concha',      100, null,              '2026-09-25 18:00:00-06', 'seed-concha-05'),
  ('5eed0000-0000-4000-8000-000000000086', 'concha',      100, 'Vero',            '2026-09-28 11:35:00-06', 'seed-concha-06')
) as v(id, slug, amount, sponsor_name, paid_at, pey_charge_id)
join public.dogs d on d.slug = v.slug
on conflict (id) do nothing;
