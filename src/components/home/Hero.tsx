"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon, PawIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui/button-styles";
import { DogImage } from "@/components/ui/DogImage";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { EASE_OUT, useMotionPrefs } from "@/hooks/useMotionPrefs";
import type { Dog } from "@/types";

interface HeroProps {
  /** Lomito que se muestra en la tarjeta flotante. */
  featured: Dog;
}

export function Hero({ featured }: HeroProps) {
  const { reduced } = useMotionPrefs();

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: EASE_OUT },
  });

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-linear-to-b from-cream-100 to-cream-50"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-coral-300/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 size-80 rounded-full bg-cream-300/60 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-10 md:grid-cols-2 md:items-center md:pb-24 md:pt-16">
        <div>
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-extrabold text-brand-700 ring-1 ring-cafe-900/10"
          >
            <PawIcon width={16} height={16} />
            Rescate independiente · Donativos con CoDi
          </motion.p>

          <h1
            id="hero-title"
            className="mt-5 text-[2.6rem] font-semibold text-cafe-900 sm:text-6xl"
          >
            Apadrina un <span className="text-brand-600">lomito</span> en 10 segundos
          </h1>

          <motion.p {...rise(0.1)} className="mt-5 max-w-xl text-lg text-cafe-700 sm:text-xl">
            Elige a tu lomito, dona con CoDi desde tu celular y ve en vivo cómo
            avanza su meta. Sin comisiones, sin vueltas y con mucha cola moviéndose.
          </motion.p>

          <motion.div {...rise(0.2)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="#lomitos" className={buttonStyles("primary", "lg")}>
              Ver lomitos
              <ArrowRightIcon width={22} height={22} />
            </Link>
            <Link href="#como-funciona" className={buttonStyles("secondary", "lg")}>
              Cómo funciona
            </Link>
          </motion.div>

          <motion.p {...rise(0.3)} className="mt-5 text-sm font-bold text-cafe-600">
            Sin comisión · Directo a la rescatista · Pagas desde la app de tu banco
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT }}
          className="relative mx-auto w-full max-w-md md:max-w-none"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-cream-200 shadow-lift ring-4 ring-white">
            <DogImage
              photo={featured.photos[0]}
              sizes="(min-width: 768px) 560px, 100vw"
              priority
            />
          </div>

          <motion.div
            animate={reduced ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 left-3 right-3 sm:left-auto sm:right-[-1rem] sm:w-72"
          >
            <Link
              href={`/lomitos/${featured.slug}`}
              className="block rounded-2xl bg-white p-4 shadow-lift ring-1 ring-cafe-900/10 transition-transform hover:-translate-y-0.5"
            >
              <p className="text-sm font-bold text-cafe-600">Meta de {featured.name}</p>
              <p className="mb-3 font-display text-lg font-semibold">{featured.goal.title}</p>
              <ProgressBar
                raisedMxn={featured.raisedMxn}
                goalMxn={featured.goal.amountMxn}
                label={`Meta de ${featured.name}`}
              />
            </Link>
          </motion.div>

          {reduced ? null : (
            <>
              <motion.span
                aria-hidden
                animate={{ y: [0, -14, 0], rotate: [-12, 8, -12] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-4 -top-5 text-brand-500"
              >
                <PawIcon width={44} height={44} />
              </motion.span>
              <motion.span
                aria-hidden
                animate={{ y: [0, 12, 0], rotate: [10, -8, 10] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-2 top-10 hidden text-coral-400 sm:block"
              >
                <PawIcon width={30} height={30} />
              </motion.span>
            </>
          )}
        </motion.div>
      </div>
      <div className="h-6 md:h-0" aria-hidden />
    </section>
  );
}
