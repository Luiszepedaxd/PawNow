import { buttonStyles } from "@/components/ui/button-styles";

interface PaymentFailureProps {
  reason: "expired" | "failed";
  onRetry: () => void;
}

export function PaymentFailure({ reason, onRetry }: PaymentFailureProps) {
  const expired = reason === "expired";
  return (
    <div className="space-y-5 text-center" role="alert">
      <p aria-hidden className="text-5xl">
        🐶
      </p>
      <div>
        <p className="font-display text-2xl font-semibold">
          {expired ? "Se acabó el tiempo del cobro" : "No pudimos completar el pago"}
        </p>
        <p className="mt-2 text-cafe-600">
          {expired
            ? "El cobro venció antes de recibir el pago. No se te cobró nada; genera uno nuevo cuando quieras."
            : "Algo salió mal con el pago y no se concretó. Puedes intentarlo otra vez."}
        </p>
      </div>
      <button type="button" onClick={onRetry} className={buttonStyles("primary", "lg", "w-full")}>
        Intentar de nuevo
      </button>
    </div>
  );
}
