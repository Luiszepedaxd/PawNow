import { DonationServiceError } from "@/services/donations";

/** Traduce un error técnico a un mensaje amable en español. */
export function describeDonationError(error: unknown): string {
  if (error instanceof DonationServiceError) {
    switch (error.code) {
      case "network":
        return "No pudimos conectarnos. Revisa tu internet e inténtalo de nuevo.";
      case "http":
        if (error.httpStatus === 400 || error.httpStatus === 422) {
          return "Revisa el monto o el nombre e inténtalo otra vez.";
        }
        if (error.httpStatus === 429) {
          return "Muchos intentos seguidos. Espera un momentito y vuelve a intentar.";
        }
        return "Algo falló de nuestro lado. Inténtalo de nuevo en un ratito.";
      case "invalid-response":
        return "Recibimos una respuesta rara del servidor. Inténtalo de nuevo.";
    }
  }
  return "Algo salió mal. Inténtalo de nuevo.";
}
