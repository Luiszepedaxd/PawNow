"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE_OUT } from "@/hooks/useMotionPrefs";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Retraso en segundos (útil para escalonar tarjetas). */
  delay?: number;
  /** Desplazamiento vertical inicial en px. */
  y?: number;
}

/** Hace aparecer su contenido suavemente al entrar en pantalla (una sola vez). */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px 0px" }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
