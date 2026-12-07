import { Reveal } from "@/components/ui/Reveal";
import { DogImage } from "@/components/ui/DogImage";
import { ExampleBadge } from "@/components/ui/ExampleBadge";
import type { RescuerProfile } from "@/types";

interface AboutRescuerProps {
  rescuer: RescuerProfile;
}

export function AboutRescuer({ rescuer }: AboutRescuerProps) {
  return (
    <section
      id="rescatista"
      aria-labelledby="rescatista-title"
      className="mx-auto max-w-6xl px-5 py-20"
    >
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="relative aspect-[4/3] -rotate-2 overflow-hidden rounded-[2rem] bg-cream-200 shadow-lift ring-4 ring-white">
              <DogImage
                photo={rescuer.photo}
                sizes="(min-width: 768px) 480px, 100vw"
              />
            </div>
            {rescuer.isExample ? (
              <ExampleBadge label="Foto de ejemplo" className="absolute -bottom-3 right-4" />
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-600">
            Sobre la rescatista
          </p>
          <h2 id="rescatista-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
            Hola, soy {rescuer.name}
          </h2>
          <p className="mt-2 font-display text-xl text-cafe-700">{rescuer.headline}</p>

          <div className="mt-5 space-y-4 text-lg text-cafe-600">
            {rescuer.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {rescuer.isExample ? (
            <p className="mt-5">
              <ExampleBadge label="Texto de ejemplo" />
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
