/** Arma el link para compartir por WhatsApp (funciona en celular y web). */
export function buildWhatsAppShareUrl(text: string, url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
}

/** Mensaje que se precarga al compartir el perfil de un lomito. */
export function buildDogShareMessage(dogName: string): string {
  return `Ya soy padrino de ${dogName} en PawNow 🐾 ¿Te animas a apadrinar un lomito?`;
}
