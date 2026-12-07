import { CheckIcon } from "@/components/icons";
import type { RescuerVerification } from "@/types";

const LABELS: Record<RescuerVerification, { label: string; detail: string }> = {
  identity: { label: "Identidad verificada", detail: "INE + domicilio" },
  "civil-association": { label: "Asociación civil registrada", detail: "Acta constitutiva" },
};

/** Insignias de verificación de una rescatista. */
export function VerificationBadges({
  verifications,
  className = "",
}: {
  verifications: RescuerVerification[];
  className?: string;
}) {
  if (verifications.length === 0) return null;
  return (
    <ul aria-label="Verificaciones" className={`flex flex-wrap gap-2 ${className}`}>
      {verifications.map((verification) => (
        <li
          key={verification}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-sm font-extrabold text-brand-700"
        >
          <CheckIcon width={16} height={16} />
          {LABELS[verification].label}
          <span className="font-bold text-cafe-700">· {LABELS[verification].detail}</span>
        </li>
      ))}
    </ul>
  );
}
