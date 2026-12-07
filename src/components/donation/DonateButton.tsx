import { HeartIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui/button-styles";

interface DonateButtonProps {
  /** false cuando no hay NEXT_PUBLIC_API_URL: no se puede donar todavía. */
  enabled: boolean;
  onClick: () => void;
  className?: string;
}

/**
 * Botón "Donar". Si los donativos no están configurados muestra
 * "Donativos disponibles muy pronto" y NO hace nada (nunca simula un pago).
 */
export function DonateButton({ enabled, onClick, className = "" }: DonateButtonProps) {
  if (!enabled) {
    return (
      <button
        type="button"
        aria-disabled="true"
        className={`${buttonStyles("secondary", "lg", "w-full cursor-not-allowed")} !bg-cream-200 !text-cafe-700 ${className}`}
      >
        Donativos disponibles muy pronto
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={buttonStyles("primary", "lg", `w-full ${className}`)}
    >
      <HeartIcon width={22} height={22} />
      Donar
    </button>
  );
}
