import { SITE_URL_ENV } from "@/config/env";

export const SITE_NAME = "PawNow";
export const SITE_TAGLINE = "Apadrina un lomito en 10 segundos";
export const SITE_DESCRIPTION =
  "Apadrina lomitos rescatados con CoDi desde tu celular. El dinero llega al instante, sin comisión, y ves la meta llenarse en vivo.";

export const LEGAL_NOTICE =
  "PawNow es un proyecto independiente de rescate. Los donativos los recibe directamente la rescatista. No es una asociación civil registrada y los donativos no son deducibles.";

/** URL base absoluta del sitio (para canonical, sitemap y Open Graph). */
export function getSiteUrl(): string {
  if (SITE_URL_ENV) return SITE_URL_ENV;
  const vercelHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercelHost) return `https://${vercelHost}`;
  return "http://localhost:3000";
}
