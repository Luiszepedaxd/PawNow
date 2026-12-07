import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DogProfile } from "@/components/dogs/DogProfile";
import { getAllDogs } from "@/data/dogs";
import { getDogLive } from "@/lib/dogs-live";
import { formatMxn } from "@/lib/format";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
// Debe ser literal; igual a PROGRESS_REVALIDATE.
export const revalidate = 30;

export function generateStaticParams() {
  return getAllDogs().map((dog) => ({ slug: dog.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dog = await getDogLive(slug);
  if (!dog) return {};

  const title = `Apadrina a ${dog.name}`;
  const description = `${dog.tagline} Meta: ${dog.goal.title} · ${formatMxn(dog.goal.amountMxn)}. Dona con CoDi desde tu celular.`;

  return {
    title,
    description,
    alternates: { canonical: `/lomitos/${dog.slug}` },
    openGraph: {
      title: `${title} en PawNow`,
      description,
      url: `/lomitos/${dog.slug}`,
      type: "website",
    },
  };
}

export default async function DogPage({ params }: PageProps) {
  const { slug } = await params;
  const dog = await getDogLive(slug);
  if (!dog) notFound();

  return <DogProfile dog={dog} />;
}
