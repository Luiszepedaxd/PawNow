"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { EASE_OUT } from "@/hooks/useMotionPrefs";
import { PawIcon } from "@/components/icons";
import { ANONYMOUS_SPONSOR_NAME } from "@/lib/donation-rules";
import { sponsorAvatarUrl } from "@/lib/sponsor-avatar";
import { formatMxn, formatSponsorCount } from "@/lib/format";
import type { Sponsor } from "@/types";

const VISIBLE_BY_DEFAULT = 6;

interface SponsorListProps {
  dogName: string;
  sponsors: Sponsor[];
  /** Padrino recién agregado (se resalta un momento). */
  highlightId?: string | null;
}

export function SponsorList({ dogName, sponsors, highlightId }: SponsorListProps) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? sponsors : sponsors.slice(0, VISIBLE_BY_DEFAULT);
  const hiddenCount = sponsors.length - visible.length;

  return (
    <section aria-labelledby="padrinos-title">
      <h2 id="padrinos-title" className="text-2xl font-semibold">
        Los padrinos de {dogName}
        <span className="ml-2 align-middle text-base font-bold text-cafe-600">
          {formatSponsorCount(sponsors.length)}
        </span>
      </h2>

      {sponsors.length === 0 ? (
        <p className="mt-4 rounded-2xl bg-cream-100 p-5 text-cafe-700">
          Aún no tiene padrinos. ¡Sé el primero y que tu nombre salga aquí!
        </p>
      ) : (
        <ol className="mt-4 space-y-2.5" aria-live="polite">
          <AnimatePresence initial={false}>
            {visible.map((sponsor) => (
              <motion.li
                key={sponsor.id}
                layout
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className={`flex items-center gap-3 rounded-2xl p-3 pr-4 ring-1 ${
                  sponsor.id === highlightId
                    ? "bg-brand-100 ring-brand-600"
                    : "bg-white ring-cafe-900/10"
                }`}
              >
                {sponsor.name === ANONYMOUS_SPONSOR_NAME ? (
                  <span
                    aria-hidden
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-coral-300 text-cafe-900"
                  >
                    <PawIcon width={22} height={22} />
                  </span>
                ) : (
                  <Image
                    src={sponsorAvatarUrl(sponsor.id)}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10 shrink-0 rounded-full object-cover"
                  />
                )}
                <span className="min-w-0 flex-1 truncate font-bold">{sponsor.name}</span>
                <span className="font-display text-lg font-semibold text-cafe-700">
                  {formatMxn(sponsor.amountMxn)}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      )}

      {sponsors.length > VISIBLE_BY_DEFAULT ? (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-4 rounded-full px-4 py-2 font-extrabold text-brand-700 hover:bg-brand-100"
        >
          {expanded ? "Ver menos" : `Ver ${hiddenCount} más`}
        </button>
      ) : null}
    </section>
  );
}
