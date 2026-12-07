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
