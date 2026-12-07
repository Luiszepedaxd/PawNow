import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DogCard } from "@/components/dogs/DogCard";
import { VerificationBadges } from "@/components/rescuer/VerificationBadges";
import { ArrowLeftIcon } from "@/components/icons";
import { DogImage } from "@/components/ui/DogImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getRescuerBySlug, rescuers } from "@/data/rescuers";
import { getDogsLive } from "@/lib/dogs-live";
import { formatMxn } from "@/lib/format";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
// Debe ser literal; igual a PROGRESS_REVALIDATE.
export const revalidate = 30;

export function generateStaticParams() {
  return rescuers.map((rescuer) => ({ slug: rescuer.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const rescuer = getRescuerBySlug(slug);
  if (!rescuer) return {};
  return {
    title: `${rescuer.name}, rescatista`,
    description: `${rescuer.headline} Conoce su historia y a los lomitos que rescata.`,
    alternates: { canonical: `/rescatistas/${rescuer.slug}` },
  };
}

export default async function RescuerPage({ params }: PageProps) {
  const { slug } = await params;
  const rescuer = getRescuerBySlug(slug);
  if (!rescuer) notFound();

  const dogs = (await getDogsLive()).filter((dog) => dog.rescuerSlug === slug);
  const current = dogs.filter((dog) => !dog.completed);
  const completed = dogs.filter((dog) => dog.completed);
  const stats = [
    { label: dogs.length === 1 ? "Lomito rescatado" : "Lomitos rescatados", value: String(dogs.length) },
    {
      label: "Recaudado para sus lomitos",
      value: formatMxn(dogs.reduce((total, dog) => total + dog.raisedMxn, 0)),
    },
    {
      label: "Padrinos",
      value: String(dogs.reduce((total, dog) => total + dog.sponsors.length, 0)),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-6 md:pt-10">
      <nav aria-label="Migas de pan">
        <Link
          href="/#rescatista"
          className="inline-flex items-center gap-2 rounded-full py-2 pr-3 font-extrabold text-brand-700 hover:underline"
        >
          <ArrowLeftIcon width={20} height={20} />
          Inicio
        </Link>
      </nav>

      <header className="mt-4 grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto aspect-[4/3] max-w-md -rotate-2 overflow-hidden rounded-[2rem] bg-cream-200 shadow-lift ring-4 ring-white">
            <DogImage photo={rescuer.photo} sizes="(min-width: 768px) 480px, 100vw" priority />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-600">
            Rescatista del mes
          </p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{rescuer.name}</h1>
          <p className="mt-2 font-display text-xl text-cafe-700">{rescuer.headline}</p>
          <VerificationBadges verifications={rescuer.verifications} className="mt-4" />

          <section aria-labelledby="historia-rescatista" className="mt-6">
            <h2 id="historia-rescatista" className="sr-only">
              Su historia
            </h2>
            <div className="space-y-4 text-lg text-cafe-600">
              {rescuer.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </Reveal>
      </header>

      <dl className="mt-12 grid gap-3 sm:grid-cols-3 sm:gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-row-reverse items-center justify-between gap-3 rounded-3xl bg-white px-5 py-4 shadow-soft ring-1 ring-cafe-900/10 sm:flex-col-reverse sm:justify-center sm:p-6 sm:text-center"
          >
            <dt className="mt-1 text-sm font-bold text-cafe-600 sm:text-base">{stat.label}</dt>
            <dd className="font-display text-3xl font-semibold text-brand-600 sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="lomitos-actuales" className="mt-20">
        <Reveal>
          <SectionHeading
            id="lomitos-actuales"
            eyebrow="Sus lomitos"
            title={`Los lomitos de ${rescuer.name} ahorita`}
            description="Cada uno tiene una meta. Apadrínalo con CoDi desde tu celular."
          />
        </Reveal>
        <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {current.map((dog, index) => (
            <li key={dog.slug}>
              <Reveal delay={index * 0.1} className="h-full">
                <DogCard dog={dog} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {completed.length > 0 ? (
        <section aria-labelledby="rescates-completados" className="mt-20">
          <Reveal>
            <SectionHeading
              id="rescates-completados"
              eyebrow="Ya tienen familia"
              title="Rescates completados"
              description="Lomitos que juntaron su meta gracias a sus padrinos y hoy tienen familia."
            />
          </Reveal>
          <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {completed.map((dog, index) => (
              <li key={dog.slug}>
                <Reveal delay={index * 0.1} className="h-full">
                  <DogCard dog={dog} />
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
