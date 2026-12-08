import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { getRescuerBySlug } from "@/data/rescuers";

interface RescuerSealProps {
  /** Slug de la rescatista del lomito (dog.rescuerSlug). */
  slug: string;
  /** En el modal se abre aparte para no perder el donativo en curso. */
  newTab?: boolean;
  className?: string;
}

/**
 * Sello "a quién llega el dinero". La verificación es de PawNow (identidad de la
 * rescatista, ver /rescatistas/[slug]); no es una verificación de pey ni del banco.
 */
export function RescuerSeal({ slug, newTab = false, className = "" }: RescuerSealProps) {
  const rescuer = getRescuerBySlug(slug);
  if (!rescuer) return null;
  return (
    <Link
      href={`/rescatistas/${rescuer.slug}`}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`flex items-center gap-3 rounded-2xl bg-brand-100/70 p-3 text-left ring-1 ring-brand-600/20 transition-colors hover:bg-brand-100 ${className}`}
    >
      <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
        <CheckIcon width={20} height={20} />
      </span>
      <span className="text-sm leading-snug text-cafe-700">
        <strong className="block text-base text-cafe-900">El dinero llega a {rescuer.name}</strong>
        Rescatista verificada por PawNow
        {newTab ? <span className="sr-only"> (se abre en otra pestaña)</span> : null}
      </span>
    </Link>
  );
}
