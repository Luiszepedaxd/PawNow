/**
 * Lectura centralizada de variables de entorno públicas.
 *
 * Importante: Next.js solo "inyecta" las variables NEXT_PUBLIC_* si se
 * referencian de forma literal (process.env.NEXT_PUBLIC_API_URL), por eso
 * no se leen con corchetes ni en un bucle.
 */

function cleanUrl(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  return trimmed.replace(/\/+$/, "");
}

/**
 * URL base del backend de cobros. Por defecto es el mismo sitio ("/api", rutas
 * de Next.js en src/app/api). NEXT_PUBLIC_API_URL solo sirve para apuntar a otro backend.
 */
export const API_URL: string = cleanUrl(process.env.NEXT_PUBLIC_API_URL) ?? "/api";

/** URL pública del sitio (opcional) para metadatos Open Graph. */
export const SITE_URL_ENV: string | undefined = cleanUrl(
  process.env.NEXT_PUBLIC_SITE_URL,
);
