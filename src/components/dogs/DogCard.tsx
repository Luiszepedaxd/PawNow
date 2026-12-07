"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { DogImage } from "@/components/ui/DogImage";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatMxn, formatSex, formatSponsorCount } from "@/lib/format";
import type { Dog } from "@/types";

interface DogCardProps {
  dog: Dog;
}

export function DogCard({ dog }: DogCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-cafe-900/10 transition-shadow hover:shadow-lift has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-cafe-900"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
        {dog.completed ? (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-brand-600 px-3 py-1 text-sm font-extrabold text-white shadow-soft">
            Meta cumplida ✓
          </span>
        ) : null}
        <DogImage
          photo={dog.photos[0]}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-bold text-cafe-600">
          {formatSex(dog.sex)} · {dog.ageLabel} · {dog.sizeLabel}
        </p>

        <h3 className="mt-1 text-2xl font-semibold">
          <Link
            href={`/lomitos/${dog.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {dog.name}
          </Link>
        </h3>

        <p className="mt-1 text-cafe-600">{dog.tagline}</p>

        <div className="mt-5">
          <p className="mb-3 font-bold">
            Meta: {dog.goal.title} · {formatMxn(dog.goal.amountMxn)}
          </p>
          <ProgressBar
            raisedMxn={dog.raisedMxn}
            goalMxn={dog.goal.amountMxn}
            label={`Meta de ${dog.name}: ${dog.goal.title}`}
          />
        </div>

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-sm font-bold text-cafe-600">
            {formatSponsorCount(dog.sponsors.length)}
          </span>
          <span className="inline-flex items-center gap-1.5 font-extrabold text-brand-600 group-hover:text-brand-700">
            {dog.completed ? "Ver su historia" : "Apadrinar"}
            <ArrowRightIcon
              width={20}
              height={20}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
