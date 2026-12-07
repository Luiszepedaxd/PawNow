/**
 * Las URLs que regresa el backend se validan antes de usarlas en la interfaz,
 * para no abrir ni mostrar nada inesperado (por ejemplo "javascript:").
 */

/** Solo https. */
export function isSafeHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

const IMAGE_DATA_URL = /^data:image\/(png|jpeg|jpg|gif|webp|svg\+xml);base64,[a-z0-9+/=]+$/i;

/** https o data URL de imagen (para el QR). */
export function isSafeImageUrl(value: string): boolean {
  return isSafeHttpsUrl(value) || IMAGE_DATA_URL.test(value);
}
