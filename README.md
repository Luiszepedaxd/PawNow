# 🐾 PawNow

Landing y sitio de **PawNow**, un proyecto para el Hackatón México 2026: la gente apadrina lomitos rescatados por una rescatista independiente y dona con **CoDi** desde su celular. El dinero llega directo a la rescatista, la barra de la meta se llena en vivo y el donador aparece como padrino.

- Next.js 15 (App Router) + TypeScript estricto
- Tailwind CSS 4
- Framer Motion (respeta `prefers-reduced-motion`)
- Sin backend propio: el cobro y los webhooks viven en un backend aparte (AWS Lambda + API Gateway). El frontend solo llama a `NEXT_PUBLIC_API_URL`.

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

> `raisedMxn` y los padrinos de `dogs.ts` son la fuente de la barra al cargar la página. Cuando un pago se confirma, la barra y la lista se actualizan en la pantalla de quien donó. Si tu backend llega a exponer los totales reales, el único lugar a cambiar es el hook `src/hooks/useDogProgress.ts`.

## Cómo configurar `NEXT_PUBLIC_API_URL`

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_API_URL=https://abc123.execute-api.us-east-1.amazonaws.com/prod
```

- Sin diagonal final.
- **Si no está definida, el botón dice "Donativos disponibles muy pronto"** y no pasa nada al tocarlo. PawNow nunca simula un pago exitoso.
- Las variables `NEXT_PUBLIC_*` se incluyen al **compilar**: si la cambias, vuelve a correr `npm run build` (o redespliega en Vercel).
- Tu API debe permitir CORS desde el dominio del sitio.

Opcional: `NEXT_PUBLIC_SITE_URL` (ej. `https://pawnow.mx`) para las URLs absolutas de Open Graph. En Vercel se detecta sola.

### Contrato del API

**`POST {NEXT_PUBLIC_API_URL}/donations`**

```jsonc
// Petición
{ "dogSlug": "canela", "amount": 100, "sponsorName": "Lalo" }   // sponsorName es opcional

// Respuesta (200/201)
{
  "id": "don_123",
  "status": "pending",
  "paymentUrl": "https://…",         // link de pago CoDi (solo https)
  "qrImageUrl": "https://… o data:image/png;base64,…",
  "expiresAt": "2026-12-07T18:30:00Z" // opcional
}
```

Debe venir al menos `paymentUrl` o `qrImageUrl`. En celular se muestra el botón "Pagar con CoDi en mi banco" (`paymentUrl`); en computadora, el QR.

**`GET {NEXT_PUBLIC_API_URL}/donations/{id}`**

```json
{ "id": "don_123", "status": "paid" }
```

`status` puede ser `pending`, `paid`, `expired` o `failed`. El frontend consulta cada 3 s (con espera creciente si hay fallos de red), consulta de inmediato cuando la persona regresa de la app de su banco y se rinde a los 10 min o en `expiresAt`. Cuando llega `paid` se lanza la celebración y se actualiza la barra.

> Importante: el estatus `paid` debe salir de la confirmación real del banco/webhook en tu backend, nunca del frontend.

## Cómo desplegar en Vercel

1. Sube el repo a GitHub.
2. En [vercel.com/new](https://vercel.com/new) importa el repositorio. Vercel detecta Next.js solo; no hay que configurar nada más.
3. En **Settings → Environment Variables** agrega `NEXT_PUBLIC_API_URL` (y opcionalmente `NEXT_PUBLIC_SITE_URL`).
4. Despliega. Si cambias variables después, haz un **Redeploy**.

## Arquitectura

```
src/
├─ app/                  Rutas (App Router): home, /lomitos/[slug], OG images, sitemap, robots
├─ components/
│  ├─ home/              Hero, HowItWorks, WhyCodi, AboutRescuer, Transparency
│  ├─ dogs/              DogCard, DogGrid, DogProfile, DogGallery, SponsorList
│  ├─ donation/          DonateModal, DonateForm, DonateButton, PaymentStatus,
│  │                     PaymentCelebration, PaymentFailure
│  ├─ layout/ ui/        Header, Footer, ProgressBar, Reveal, botones…
├─ hooks/                useDonation, usePaymentStatus, useDogProgress, useDonationForm, useFocusTrap
├─ services/donations.ts Interfaz DonationService + implementación HttpDonationService
├─ data/                 dogs.ts, rescuer.ts, transparency.ts
├─ lib/                  Funciones puras: formato, validaciones, progreso, URLs seguras
└─ types/                Tipos compartidos
```

- **Responsabilidad única:** los componentes visuales no tienen lógica de negocio; esta vive en hooks y en `lib/`.
- **Inversión de dependencias:** componentes y hooks dependen de la interfaz `DonationService`. Para cambiar de backend (o hacer un servicio de pruebas) escribe otra clase que la implemente y devuélvela en `src/services/index.ts`.
- Las URLs que regresa el API (`paymentUrl`, `qrImageUrl`) se validan antes de usarse (solo `https` o imágenes `data:`).

## Accesibilidad

Mobile first, contraste AA, navegación completa con teclado, foco visible, modal con foco atrapado y cierre con `Esc`, `alt` en imágenes, barras de progreso con `role="progressbar"` y respeto a `prefers-reduced-motion`.

## Aviso

PawNow es un proyecto independiente de rescate. Los donativos los recibe directamente la rescatista. No es una asociación civil registrada y los donativos no son deducibles. El sitio no usa el nombre ni el logo de pey ni de Banco de México como marca propia.
