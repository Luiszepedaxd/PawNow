/**
 * Video de demo de PawNow (2:46). Vive en Supabase Storage (bucket público "demo")
 * para no inflar el repo ni el build de Vercel. Si lo reemplazas, sube un archivo
 * nuevo con otro nombre (v2) para evitar caché vieja y cambia solo estas constantes.
 */
const DEMO_BASE = "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/demo";

export const DEMO_VIDEO_URL = `${DEMO_BASE}/pawnow-demo-v1.mp4`;
export const DEMO_POSTER_URL = `${DEMO_BASE}/pawnow-demo-poster-v1.jpg`;
export const DEMO_POSTER_SIZE = { width: 1280, height: 720 } as const;
export const DEMO_VIDEO_SIZE = { width: 1920, height: 1080 } as const;
/** Duración aproximada para mostrarla en pantalla. */
export const DEMO_DURATION_LABEL = "2 min 46 s";
export const DEMO_TITLE = "Mira cómo funciona PawNow";
export const DEMO_DESCRIPTION =
  "Un recorrido de menos de 3 minutos: eliges a tu lomito, pagas con CoDi desde tu banco y ves cómo la página reacciona al instante. Incluye un pago real de $1.";
