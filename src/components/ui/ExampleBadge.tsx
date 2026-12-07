interface ExampleBadgeProps {
  label?: string;
  className?: string;
}

/** Etiqueta que marca contenido de ejemplo para que se reemplace por el real. */
export function ExampleBadge({ label = "Ejemplo", className = "" }: ExampleBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-cafe-900 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-cream-50 ${className}`}
    >
      {label}
    </span>
  );
}
