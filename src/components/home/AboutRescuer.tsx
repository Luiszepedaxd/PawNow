import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { VerificationBadges } from "@/components/rescuer/VerificationBadges";
import { Reveal } from "@/components/ui/Reveal";
import { DogImage } from "@/components/ui/DogImage";
import type { RescuerProfile } from "@/types";

interface AboutRescuerProps {
  rescuer: RescuerProfile;
}

/** "Rescatista del mes": toda la tarjeta lleva al perfil de la rescatista. */
export function AboutRescuer({ rescuer }: AboutRescuerProps) {
  return (
    <section
      id="rescatista"
      aria-labelledby="rescatista-title"
      className="mx-auto max-w-6xl px-5 py-20"
    >
      {/* ponytail: el enlace va como capa encima de toda la tarjeta (no dentro de
          Reveal, cuyo transform lo encerraría) para que foto y texto sean clicables. */}
      <div className="group relative grid items-center gap-12 rounded-[2.5rem] p-4 transition-colors hover:bg-cream-100 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-cafe-900 md:grid-cols-2 md:p-8">
        <Link
          href={`/rescatistas/${rescuer.slug}`}
          aria-labelledby="rescatista-eyebrow rescatista-title"
          className="absolute inset-0 z-10 rounded-[2.5rem] focus-visible:outline-none"
        />

        <Reveal>
          <div className="relative mx-auto aspect-[4/3] max-w-md -rotate-2 overflow-hidden rounded-[2rem] bg-cream-200 shadow-lift ring-4 ring-white">
            <DogImage
              photo={rescuer.photo}
              sizes="(min-width: 768px) 480px, 100vw"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p
            id="rescatista-eyebrow"
            className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-600"
          >
            Rescatista del mes
          </p>
          <h2 id="rescatista-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
            Hola, soy {rescuer.name}
          </h2>
          <p className="mt-2 font-display text-xl text-cafe-700">{rescuer.headline}</p>
          <VerificationBadges verifications={rescuer.verifications} className="mt-3" />

          <div className="mt-5 space-y-4 text-lg text-cafe-600">
            {rescuer.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-6 inline-flex items-center gap-1.5 font-extrabold text-brand-600 group-hover:text-brand-700">
            Conoce mi historia y a mis lomitos
            <ArrowRightIcon
              width={20}
              height={20}
              className="transition-transform group-hover:translate-x-1"
            />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
