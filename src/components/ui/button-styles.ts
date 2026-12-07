type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors duration-200 select-none text-center";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-soft hover:bg-brand-700 active:bg-brand-700",
  secondary:
    "bg-white text-cafe-900 ring-2 ring-cafe-900/15 hover:ring-cafe-900/40 hover:bg-cream-100",
  ghost: "text-brand-700 hover:bg-brand-100",
  light: "bg-cream-100 text-cafe-900 hover:bg-white",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2.5 text-base",
  lg: "min-h-14 px-7 py-3.5 text-lg",
};

/** Clases de un botón (sirve para <button>, <a> y <Link>). */
export function buttonStyles(
  variant: Variant = "primary",
  size: Size = "md",
  extra = "",
): string {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}
