import { API_URL } from "@/config/env";
import { HttpDonationService, type DonationService } from "./donations";

export type { DonationService } from "./donations";
export { DonationServiceError, HttpDonationService } from "./donations";

let cached: DonationService | null | undefined;

/**
 * Punto único donde se decide qué implementación usar. API_URL por defecto es
 * el mismo sitio ("/api"). Nunca se simula un pago: si el backend falla, se muestra el error.
 */
export function getDonationService(): DonationService | null {
  if (cached === undefined) {
    cached = new HttpDonationService(API_URL);
  }
  return cached;
}
