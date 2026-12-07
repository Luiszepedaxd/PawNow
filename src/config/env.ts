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

/** URL base del backend de cobros. undefined = donativos desactivados. */
export const API_URL: string | undefined = cleanUrl(
  process.env.NEXT_PUBLIC_API_URL,
);

/** URL pública del sitio (opcional) para metadatos Open Graph. */
export const SITE_URL_ENV: string | undefined = cleanUrl(
  process.env.NEXT_PUBLIC_SITE_URL,
);
