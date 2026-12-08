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
  /** Línea de tiempo del lomito (en orden cronológico). */
  updates?: DogUpdate[];
}

/* ---------------------------- Donaciones ---------------------------- */

export type DonationStatus = "pending" | "paid" | "expired" | "failed";

/** Lo que mandamos a POST /donations. */
export interface CreateDonationInput {
  dogSlug: string;
  amountMxn: number;
  /** Nombre opcional del padrino (ya limpio). */
  sponsorName?: string;
  /** Celular de 10 dígitos: si viene, el cobro se manda como push CoDi a su banco (en vez de QR). */
  phoneNumber?: string;
}

/** Lo mínimo que regresa el API en cualquier respuesta de donación. */
export interface DonationSnapshot {
  id: string;
  status: DonationStatus;
  /** Link de pago CoDi (solo https). Útil cuando se dona desde el mismo celular. */
  paymentUrl?: string;
  /** Imagen del QR de CoDi: URL https o data URL de imagen. */
  qrImageUrl?: string;
  /** "push": el cobro se mandó a la app del banco (no hay QR que mostrar). */
  method?: "push";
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

/** Veterinaria aliada certificada donde la rescatista comprueba sus gastos. */
export interface VetClinic {
  slug: string;
  name: string;
  /** Ej. "Coyoacán, CDMX". */
  neighborhood: string;
  /** MVZ responsable. */
  vetName: string;
  /** Solo los últimos dígitos de la cédula profesional (nunca el número completo). */
  cedulaMasked: string;
}

export interface TransparencyEntry {
  id: string;
  /** Fecha ISO (AAAA-MM-DD). */
  date: string;
  concept: string;
  amountMxn: number;
  /** Lomito al que se destinó el gasto. */
  dogSlug: string;
  /** Veterinaria aliada que emitió la factura. */
  clinicSlug: string;
  /** Primeros y últimos 4 caracteres del folio fiscal (UUID) del CFDI. */
  cfdi: { start: string; end: string };
  /** Foto del ticket/factura o del lomito en la veterinaria. */
  evidence: DogPhoto;
}

/** Actualización con fecha en la línea de tiempo de un lomito. */
export interface DogUpdate {
  /** Fecha ISO (AAAA-MM-DD). */
  date: string;
  title: string;
  detail?: string;
  photo?: DogPhoto;
}

export type RescuerVerification = "identity" | "civil-association";

export interface RescuerProfile {
  /** Se usa en la URL: /rescatistas/[slug]. */
  slug: string;
  city?: string;
  name: string;
  headline: string;
  paragraphs: string[];
  photo: DogPhoto;
  /** Insignias de verificación de la rescatista. */
  verifications: RescuerVerification[];
}
