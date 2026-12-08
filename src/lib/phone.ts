/** Celular mexicano a 10 dígitos (acepta espacios, guiones o +52). Regresa los 10 dígitos o null. */
export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "").replace(/^52(?=\d{10}$)/, "");
  return /^\d{10}$/.test(digits) ? digits : null;
}
