"use client";

import Link from "next/link";
import { useState } from "react";
import { DonateButton } from "@/components/donation/DonateButton";
import { DonateModal } from "@/components/donation/DonateModal";
import { ArrowLeftIcon } from "@/components/icons";
import { RescuerSeal } from "@/components/rescuer/RescuerSeal";
import { Transparency } from "@/components/transparency/Transparency";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Reveal } from "@/components/ui/Reveal";
import { useDogProgress } from "@/hooks/useDogProgress";
import { useDonation } from "@/hooks/useDonation";
import { formatMxn, formatSex } from "@/lib/format";
import { getDonationService } from "@/services";
import type { Dog } from "@/types";
import { transparency } from "@/data/transparency";
import { buildDogLedgers, buildTransparencyRows, sumEntries } from "@/lib/transparency";
import { DogGallery } from "./DogGallery";
import { DogTimeline } from "./DogTimeline";
import { SponsorList } from "./SponsorList";

interface DogProfileProps {
  dog: Dog;
}

/**
 * Perfil de un lomito. Solo ensambla piezas: la lógica vive en los hooks
 * (useDogProgress, useDonation) y la comunicación con el API en el servicio.
 */
export function DogProfile({ dog }: DogProfileProps) {
  const progress = useDogProgress(dog);
  const [modalOpen, setModalOpen] = useState(false);

  const flow = useDonation(getDonationService(), {
    onPaid: (donation) => {
      progress.registerPaidDonation(donation.id, donation.amountMxn, donation.sponsorName);
      setModalOpen(true); // por si la persona había cerrado el modal mientras pagaba
    },
  });

  const closeModal = () => {
    setModalOpen(false);
    // Estados finales o con error: la próxima vez se empieza de cero.
    if (flow.phase === "paid" || flow.phase === "expired" || flow.phase === "failed" || flow.phase === "error") {
      flow.reset();
    }
  };

  const openModal = () => setModalOpen(true);
  // Meta cumplida: ya no se reciben donativos (el API también lo rechaza).
  const closed = progress.goalReached;

  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 pt-6 md:pt-10">
      <nav aria-label="Migas de pan">
        <Link
          href="/#lomitos"
          className="inline-flex items-center gap-2 rounded-full py-2 pr-3 font-extrabold text-brand-700 hover:underline"
        >
          <ArrowLeftIcon width={20} height={20} />
          Todos los lomitos
        </Link>
      </nav>

      <header className="mt-4">
        <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-cafe-600">
          {formatSex(dog.sex)} · {dog.ageLabel} · {dog.sizeLabel}
        </p>
        <h1 className="mt-1 text-4xl font-semibold sm:text-5xl">{dog.name}</h1>
        <p className="mt-2 max-w-2xl text-lg text-cafe-600">{dog.tagline}</p>
      </header>

      <div className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="md:col-start-1 md:row-start-1">
          <DogGallery photos={dog.photos} />
        </div>

        <aside
          aria-labelledby="meta-title"
          className="self-start md:sticky md:top-24 md:col-start-2 md:row-span-3 md:row-start-1"
        >
          <Reveal>
            <div className="rounded-[2rem] bg-white p-6 shadow-lift ring-1 ring-cafe-900/10">
              <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-600">
                Meta de {dog.name}
              </p>
              <h2 id="meta-title" className="mt-1 text-2xl font-semibold">
                {dog.goal.title} · {formatMxn(dog.goal.amountMxn)}
              </h2>

              <div className="mt-5">
                <ProgressBar
                  size="lg"
                  raisedMxn={progress.raisedMxn}
                  goalMxn={progress.goalMxn}
                  label={`Meta de ${dog.name}: ${dog.goal.title}`}
                />
              </div>

              {closed ? (
                <p className="mt-4 rounded-2xl bg-brand-100 p-3 text-center font-extrabold text-brand-700">
                  ¡Meta cumplida! Gracias, padrinos 🐾
                  {dog.outcome ? <span className="block font-bold">{dog.outcome}</span> : null}
                </p>
              ) : (
                <>
                  <div className="mt-6 hidden md:block">
                    <DonateButton enabled={flow.isAvailable} onClick={openModal} />
                  </div>
                  <p className="mt-3 hidden text-center text-sm text-cafe-600 md:block">
                    Dona con CoDi desde tu celular. Sin comisión.
                  </p>
                </>
              )}
              <RescuerSeal slug={dog.rescuerSlug} className="mt-5" />
            </div>
          </Reveal>
        </aside>

        <section aria-labelledby="historia-title" className="md:col-start-1 md:row-start-2">
          <h2 id="historia-title" className="text-2xl font-semibold">
            La historia de {dog.name}
          </h2>
          <div className="mt-3 space-y-4 text-lg text-cafe-700">
            {dog.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <div className="md:col-start-1 md:row-start-3">
          <DogTimeline dogName={dog.name} updates={dog.updates ?? []} />

          <SponsorList
            dogName={dog.name}
            sponsors={progress.sponsors}
            highlightId={progress.latestSponsorId}
          />
        </div>
      </div>

      <Transparency
        compact
        rows={buildTransparencyRows(
          transparency.entries.filter((entry) => entry.dogSlug === dog.slug),
          [dog],
        )}
        ledgers={buildDogLedgers([dog], transparency.entries)}
        totalSpentMxn={sumEntries(
          transparency.entries.filter((entry) => entry.dogSlug === dog.slug),
        )}
      />

      {/* Barra fija para donar con el pulgar en el celular */}
      {closed ? null : (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-cafe-900/10 bg-cream-50/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-md items-center gap-3">
            <p className="shrink-0 text-sm font-bold leading-tight text-cafe-700">
              <span className="block font-display text-lg font-semibold text-cafe-900">
                {progress.percent}%
              </span>
              de la meta
            </p>
            <DonateButton enabled={flow.isAvailable} onClick={openModal} />
          </div>
        </div>
      )}
      {closed ? null : <div aria-hidden className="h-20 md:hidden" />}

      {closed ? null : (
        <DonateModal open={modalOpen} dog={dog} flow={flow} onClose={closeModal} />
      )}
    </div>
  );
}
