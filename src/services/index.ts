import { API_URL } from "@/config/env";
import { HttpDonationService, type DonationService } from "./donations";

export type { DonationService } from "./donations";
export { DonationServiceError, HttpDonationService } from "./donations";

let cached: DonationService | null | undefined;

/**
 * Punto único donde se decide qué implementación usar.
 * Regresa null si NEXT_PUBLIC_API_URL no está definida: en ese caso la
 * interfaz muestra "Donativos disponibles muy pronto" y NUNCA simula un pago.
 */
export function getDonationService(): DonationService | null {
  if (cached === undefined) {
    cached = API_URL ? new HttpDonationService(API_URL) : null;
  }
  return cached;
}
