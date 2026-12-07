"use client";

import { useReducedMotion } from "framer-motion";

/** Easing suave (sale rápido y frena con calma) que se usa en todo el sitio. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * true si la persona pidió menos movimiento (prefers-reduced-motion).
 * Además de esto, <MotionProvider> desactiva las animaciones de transformación
 * de forma global; este hook sirve para lo que no es transformación
 * (por ejemplo, el ancho de la barra de progreso) y para animaciones decorativas.
 */
export function useMotionPrefs(): { reduced: boolean } {
  const reduced = useReducedMotion();
  return { reduced: reduced === true };
}
