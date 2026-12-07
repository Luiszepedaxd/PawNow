"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { DogImage } from "@/components/ui/DogImage";
import { ExampleBadge } from "@/components/ui/ExampleBadge";
import type { DogPhoto } from "@/types";

interface DogGalleryProps {
  photos: DogPhoto[];
  isExample?: boolean;
}

export function DogGallery({ photos, isExample }: DogGalleryProps) {
  const [index, setIndex] = useState(0);
  const current = photos[index] ?? photos[0];
  if (!current) return null;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-cream-200 shadow-lift ring-4 ring-white">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={current.src}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <DogImage
              photo={current}
              sizes="(min-width: 768px) 55vw, 100vw"
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>
        {isExample ? <ExampleBadge className="absolute left-4 top-4 z-10" /> : null}
      </div>

      {photos.length > 1 ? (
        <ul className="mt-4 flex gap-3" aria-label="Más fotos">
          {photos.map((photo, photoIndex) => (
            <li key={photo.src} className="w-24 sm:w-28">
              <button
                type="button"
                onClick={() => setIndex(photoIndex)}
                aria-label={`Ver foto ${photoIndex + 1} de ${photos.length}`}
                aria-current={photoIndex === index}
                className={`relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-cream-200 ring-2 transition-opacity ${
                  photoIndex === index
                    ? "ring-brand-600"
                    : "opacity-70 ring-transparent hover:opacity-100"
                }`}
              >
                <DogImage photo={photo} sizes="112px" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
