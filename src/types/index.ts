/**
 * Tipos compartidos de PawNow.
 * Mantén aquí los contratos entre datos, servicios, hooks y componentes.
 */

/* ----------------------------- Lomitos ----------------------------- */

export interface DogPhoto {
  /** Ruta dentro de /public (ej. "/dogs/canela-1.jpg") o URL absoluta. */
  src: string;
  /** Texto alternativo descriptivo. Obligatorio por accesibilidad. */
  alt: string;
}

export interface Sponsor {
  id: string;
  /** Nombre que el padrino quiso mostrar. */
  name: string;
  amountMxn: number;
}

export interface DogGoal {
  /** Ej. "Croquetas de diciembre". */
  title: string;
  /** Meta en pesos mexicanos. */
  amountMxn: number;
}

export type DogSex = "macho" | "hembra";

export interface Dog {
  /** Se usa en la URL: /lomitos/[slug]. Solo minúsculas, números y guiones. */
  slug: string;
  name: string;
  sex: DogSex;
  /** Ej. "3 años" o "4 meses". */
  ageLabel: string;
  /** Ej. "Mediana". */
  sizeLabel: string;
  /** Frase corta para la tarjeta. */
  tagline: string;
  /** Párrafos de la historia. */
  story: string[];
  /** Al menos una foto. La primera es la portada. */
  photos: [DogPhoto, ...DogPhoto[]];
  goal: DogGoal;
  /** Lo que lleva recaudado hoy, en pesos. */
  raisedMxn: number;
  sponsors: Sponsor[];
  /** Slug de la rescatista que lo cuida (src/data/rescuers.ts). */
  rescuerSlug: string;
  /** true = rescate completado: su meta ya se juntó (no recibe más donativos). */
  completed?: boolean;
  /** Desenlace para rescates completados, ej. "Ya tiene familia". */
  outcome?: string;
}

/* ---------------------------- Donaciones ---------------------------- */

export type DonationStatus = "pending" | "paid" | "expired" | "failed";

/** Lo que mandamos a POST /donations. */
export interface CreateDonationInput {
  dogSlug: string;
  amountMxn: number;
  /** Nombre opcional del padrino (ya limpio). */
  sponsorName?: string;
}

/** Lo mínimo que regresa el API en cualquier respuesta de donación. */
export interface DonationSnapshot {
  id: string;
  status: DonationStatus;
  /** Link de pago CoDi (solo https). Útil cuando se dona desde el mismo celular. */
  paymentUrl?: string;
  /** Imagen del QR de CoDi: URL https o data URL de imagen. */
  qrImageUrl?: string;
  /** Fecha ISO en la que vence el cobro. */
  expiresAt?: string;
  amountMxn?: number;
}

/** Donación completa tal como la usa la interfaz. */
export interface Donation extends DonationSnapshot {
  dogSlug: string;
  amountMxn: number;
  sponsorName?: string;
}

/* ------------------------------ Varios ------------------------------ */

export type AmountSelection = number | "custom";

export interface TransparencyEntry {
  id: string;
  /** Fecha ISO (AAAA-MM-DD). */
  date: string;
  concept: string;
  amountMxn: number;
  /** Si el gasto fue para un lomito en particular. */
  dogSlug?: string;
}

export interface RescuerProfile {
  /** Se usa en la URL: /rescatistas/[slug]. */
  slug: string;
  city?: string;
  name: string;
  headline: string;
  paragraphs: string[];
  photo: DogPhoto;
}
