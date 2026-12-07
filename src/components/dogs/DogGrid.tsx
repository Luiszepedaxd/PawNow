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
            description="Cada lomito tiene una meta concreta. Mira cuánto le falta y apadrínalo desde $20."
          />
        </Reveal>

        {dogs.length === 0 ? (
          <p className="mt-12 text-center text-lg text-cafe-600">
            Estamos preparando a los primeros lomitos. ¡Vuelve muy pronto!
          </p>
        ) : (
          <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {dogs.map((dog, index) => (
              <li key={dog.slug}>
                <Reveal delay={index * 0.1} className="h-full">
                  <DogCard dog={dog} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
