import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Dog } from "@/types";
import { DogCard } from "./DogCard";

interface DogGridProps {
  dogs: Dog[];
}

export function DogGrid({ dogs }: DogGridProps) {
  return (
    <section
      id="lomitos"
      aria-labelledby="lomitos-title"
      className="bg-cream-100 py-20"
    >
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            id="lomitos-title"
            eyebrow="Los lomitos"
            title="¿A quién le echamos la mano (y la pata)?"
            description="Cada lomito tiene una meta concreta. Mira cuánto le falta y apadrínalo desde $1."
          />
        </Reveal>

        {dogs.length === 0 ? (
          <p className="mt-12 text-center text-lg text-cafe-600">
            Estamos preparando a los primeros lomitos. ¡Vuelve muy pronto!
          </p>
        ) : (
          // Celular: carrusel horizontal con scroll-snap nativo (asoma la siguiente tarjeta); md+: cuadrícula.
          <ul
            aria-label="Lomitos"
            className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 pt-2 md:mx-0 md:grid md:grid-cols-2 md:gap-7 md:overflow-visible md:px-0 lg:grid-cols-3"
          >
            {dogs.map((dog, index) => (
              <li key={dog.slug} className="w-[76vw] shrink-0 snap-start md:w-auto">
                <Reveal delay={index * 0.1} className="h-full">
                  <DogCard dog={dog} />
                </Reveal>
              </li>
            ))}
            {/* Espacio al final para que la última tarjeta también pueda alinearse (snap). */}
            <li aria-hidden className="w-[calc(24vw-3.75rem)] shrink-0 md:hidden" />
          </ul>
        )}
      </div>
    </section>
  );
}
