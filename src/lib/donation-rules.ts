import { formatMxn } from "@/lib/format";

/** Montos rápidos del modal. */
export const PRESET_AMOUNTS = [20, 50, 100] as const;

/** Límites del monto libre. Ajústalos a los que acepte tu backend/banco. */
export const MIN_AMOUNT_MXN = 10;
export const MAX_AMOUNT_MXN = 10_000;

export const SPONSOR_NAME_MAX_LENGTH = 40;

/** Convierte lo que escribió la persona ("$ 1,200") a número entero, o null. */
export function parseAmountInput(raw: string): number | null {
  const digits = raw.replace(/[^\d]/g, "");
  if (digits === "") return null;
  const value = Number.parseInt(digits, 10);
  return Number.isSafeInteger(value) ? value : null;
}

/** Regresa un mensaje de error en español, o null si el monto es válido. */
export function validateAmount(amount: number | null): string | null {
  if (amount === null) return "Escribe cuánto quieres donar.";
  if (amount < MIN_AMOUNT_MXN) {
    return `El monto mínimo es ${formatMxn(MIN_AMOUNT_MXN)}.`;
  }
  if (amount > MAX_AMOUNT_MXN) {
    return `El monto máximo por donativo es ${formatMxn(MAX_AMOUNT_MXN)}.`;
  }
  return null;
}

/** Limpia el nombre del padrino. Regresa undefined si quedó vacío. */
export function normalizeSponsorName(raw: string): string | undefined {
  const cleaned = raw
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, SPONSOR_NAME_MAX_LENGTH);
  return cleaned === "" ? undefined : cleaned;
}

export const ANONYMOUS_SPONSOR_NAME = "Padrino anónimo";
