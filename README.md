# 🐾 PawNow

Landing y sitio de **PawNow**, un proyecto para el Hackatón México 2026: la gente apadrina lomitos rescatados por una rescatista independiente y dona con **CoDi** desde su celular. El dinero llega directo a la rescatista, la barra de la meta se llena en vivo y el donador aparece como padrino.

- Next.js 15 (App Router) + TypeScript estricto
- Tailwind CSS 4
- Framer Motion (respeta `prefers-reduced-motion`)
- Backend propio en las rutas de Next.js (`src/app/api`), desplegado en Vercel: crea cobros CoDi con la API de [pey](https://docs.pey.mx/) y recibe sus webhooks. Base de datos: Supabase (Postgres).

## Cómo correrlo

Requiere Node.js 18.18 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
```

Otros comandos:

```bash
npm run build      # build de producción (sin errores ni warnings)
npm run start      # sirve el build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Cómo cambiar los perritos

Todo vive en **`src/data/dogs.ts`**. Los 3 lomitos que vienen (Canela, Don Frijol y Tlacoyo) son **de ejemplo** y muestran una etiqueta "Ejemplo".

1. Sube las fotos del lomito a `public/dogs/` (jpg, png, webp o svg).
2. En `src/data/dogs.ts` reemplaza o agrega objetos al arreglo `dogs`:

```ts
{
  slug: "canela",                 // la URL será /lomitos/canela (minúsculas, sin acentos)
  name: "Canela",
  sex: "hembra",                  // "hembra" | "macho"
  ageLabel: "3 años",
  sizeLabel: "Mediana",
  tagline: "Frase corta para la tarjeta.",
  story: ["Párrafo 1…", "Párrafo 2…"],
  photos: [
    { src: "/dogs/canela-1.jpg", alt: "Canela sentada en el patio mirando a la cámara" },
  ],                              // la primera foto es la portada; el alt es obligatorio
  goal: { title: "Croquetas de diciembre", amountMxn: 800 },
  raisedMxn: 320,                 // lo recaudado a la fecha
  sponsors: [{ id: "1", name: "Ana P.", amountMxn: 100 }],
}
```

3. Quita `isExample: true` para que desaparezca la etiqueta "Ejemplo".

Lo demás que puedes editar:

| Qué | Dónde |
| --- | --- |
| Sección "Sobre la rescatista" (texto y foto) | `src/data/rescuer.ts` + `public/rescuer/` |
| Transparencia (en qué se usó el dinero) | `src/data/transparency.ts` |
| Aviso legal del footer y textos del sitio | `src/lib/site.ts` |
| Colores y tipografías | `src/app/globals.css` (bloque `@theme`) |
| Montos rápidos y límites (mín./máx.) | `src/lib/donation-rules.ts` |

> Con Supabase configurado, la meta, lo recaudado y los padrinos salen de la base de datos (`dog_progress` + donativos pagados; la página se refresca cada 30 s). `dogs.ts` sigue siendo la fuente de fotos, historia, etc., y el respaldo si Supabase no está configurado o falla. **Un lomito nuevo debe agregarse en los dos lados**: `dogs.ts` y la tabla `dogs` (mismo `slug`; ver `supabase/seed.sql`).

## Backend de donativos (CoDi con pey)

```
Navegador ──POST /api/donations──▶ Next.js ──POST /codi/qr──▶ pey (api.pey.mx)
    ▲  (QR, id)                     │  guarda donación "pending" en Supabase
    │                               ▼
    └──GET /api/donations/{id}── Supabase ◀──webhook firmado── pey
        (cada 3 s)                 marca "paid" (idempotente) y suma a la meta
```

- `POST /api/donations` `{ dogSlug, amount, sponsorName? }` valida (monto entero de $10 a $10,000), guarda la donación como `pending`, crea un **QR CoDi** en pey (vigencia 15 min) y regresa `{ id, status, qrImageUrl, expiresAt }`.
- `GET /api/donations/{id}` regresa `{ id, status, amount, expiresAt }` (`pending | paid | expired | failed`). Nunca devuelve llaves. Como respaldo del webhook, de vez en cuando consulta a pey si el QR ya se pagó. `expired` se calcula por vigencia del QR (pey no tiene ese estatus).
- `POST /api/webhooks/pey` verifica la firma ([Standard Webhooks](https://docs.pey.mx/docs/webhooks/introduction/)) y, con el evento `codi.qr.payment_received`, marca la donación como `paid`. Es idempotente (`pey_transaction_id` es único). Si alguien paga **otra vez** el mismo QR (pey lo permite), se registra como un donativo pagado adicional.
- **El pago nunca se simula**: `paid` solo sale del webhook de pey (o de su API de transacciones).
- Solo hay QR: en la computadora se escanea con la app del banco. pey no documenta un deep link CoDi para abrir el banco desde el mismo celular, así que en celular se pide escanear el QR desde otro dispositivo (o captura de pantalla).
- Sin límite de peticiones propio (pey tiene `429 CALL_LIMIT_REACHED`; su límite exacto no está documentado). Si hay abuso, agrega rate limiting (p. ej. Vercel WAF).

## Configuración paso a paso

### 1. Supabase

1. Las tablas `dogs`, `donations` y la vista `dog_progress` ya deben existir.
2. En **SQL Editor** pega y corre **`supabase/seed.sql`**: agrega la columna `pey_transaction_id` y los lomitos de ejemplo (se puede repetir sin problema).
3. En **Project Settings → API** copia la **Project URL** (`SUPABASE_URL`) y la llave **`service_role`** (`SUPABASE_SERVICE_ROLE_KEY`). Esa llave es secreta: solo va en Vercel/`.env.local`.

### 2. pey

1. En [portal.pey.mx](https://portal.pey.mx) → **Desarrollador** crea la API key (`PEY_API_KEY`) ligada a tu cuenta CoDi. Registrar una cuenta bancaria CoDi tarda ~5 días hábiles; la cuenta de pruebas de pey (CLABE `012180015826225713`) se activa al instante. **No hay sandbox**: las pruebas son cobros reales; usa el monto mínimo del sitio ($10, `src/lib/donation-rules.ts`) hacia tu propia cuenta.
2. Despliega primero (paso 3) y luego registra el webhook: portal pey → **Desarrollador** → engrane de tu API key → URL del webhook **`https://www.pawnow.org/api/webhooks/pey`** → **Crear Webhook**. El portal muestra el secreto (`whsec_…`): ese es `PEY_WEBHOOK_SECRET`. Solo se permite un webhook por API key. En el engrane → **Webhook Logs** ves cada entrega y la respuesta.

### 3. Vercel (Settings → Environment Variables)

| Variable | Valor |
| --- | --- |
| `PEY_API_KEY` | API key de pey |
| `PEY_WEBHOOK_SECRET` | `whsec_…` del webhook |
| `SUPABASE_URL` | URL del proyecto Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | llave `service_role` |
| `PEY_BANK_ACCOUNT_ID` | (opcional) ULID de una cuenta bancaria registrada en pey |

Después de agregarlas haz un **Redeploy**. No pongas estas llaves con prefijo `NEXT_PUBLIC_`.

### 4. Probar en producción

Entra a un lomito, dona, escanea el QR con tu banco y espera la celebración. Revisa en Supabase (`donations`) que pase de `pending` a `paid`, y en pey los **Webhook Logs**.

### Chequeo de la firma del webhook

```bash
npm run check:webhook   # requiere Node 22.6+ (ejecuta TypeScript directo)
```

## Cómo desplegar en Vercel

1. Sube el repo a GitHub.
2. En [vercel.com/new](https://vercel.com/new) importa el repositorio. Vercel detecta Next.js solo; no hay que configurar nada más.
3. En **Settings → Environment Variables** agrega las variables de la tabla de arriba (ver «Configuración paso a paso»).
4. Despliega. Si cambias variables después, haz un **Redeploy**.

## Arquitectura

```
src/
├─ app/                  Rutas (App Router): home, /lomitos/[slug], OG images, sitemap, robots
│  └─ api/               Backend: donations, donations/[id], webhooks/pey
├─ components/
│  ├─ home/              Hero, HowItWorks, WhyCodi, AboutRescuer, Transparency
│  ├─ dogs/              DogCard, DogGrid, DogProfile, DogGallery, SponsorList
│  ├─ donation/          DonateModal, DonateForm, DonateButton, PaymentStatus,
│  │                     PaymentCelebration, PaymentFailure
│  ├─ layout/ ui/        Header, Footer, ProgressBar, Reveal, botones…
├─ hooks/                useDonation, usePaymentStatus, useDogProgress, useDonationForm, useFocusTrap
├─ services/donations.ts Interfaz DonationService + implementación HttpDonationService
├─ data/                 dogs.ts, rescuer.ts, transparency.ts
├─ lib/                  Formato, validaciones, progreso, URLs seguras + servidor: supabase.ts, pey.ts, pey-webhook.ts, donations-server.ts, dogs-live.ts
└─ types/                Tipos compartidos
```

- **Responsabilidad única:** los componentes visuales no tienen lógica de negocio; esta vive en hooks y en `lib/`.
- **Inversión de dependencias:** componentes y hooks dependen de la interfaz `DonationService`. Para cambiar de backend (o hacer un servicio de pruebas) escribe otra clase que la implemente y devuélvela en `src/services/index.ts`.
- Las URLs que regresa el API (`paymentUrl`, `qrImageUrl`) se validan antes de usarse (solo `https` o imágenes `data:`).

## Accesibilidad

Mobile first, contraste AA, navegación completa con teclado, foco visible, modal con foco atrapado y cierre con `Esc`, `alt` en imágenes, barras de progreso con `role="progressbar"` y respeto a `prefers-reduced-motion`.

## Aviso

PawNow es un proyecto independiente de rescate. Los donativos los recibe directamente la rescatista. No es una asociación civil registrada y los donativos no son deducibles. El sitio no usa el nombre ni el logo de pey ni de Banco de México como marca propia.
