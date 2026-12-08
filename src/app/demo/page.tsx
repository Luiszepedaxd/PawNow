import type { Metadata } from "next";
import Link from "next/link";
import { DemoVideo } from "@/components/home/DemoVideo";
import { CheckIcon } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";
import { buttonStyles } from "@/components/ui/button-styles";
import {
  DEMO_DESCRIPTION,
  DEMO_DURATION_LABEL,
  DEMO_POSTER_SIZE,
  DEMO_POSTER_URL,
  DEMO_TITLE,
  DEMO_VIDEO_SIZE,
  DEMO_VIDEO_URL,
} from "@/lib/demo";

export const metadata: Metadata = {
  title: DEMO_TITLE,
  description: DEMO_DESCRIPTION,
  alternates: { canonical: "/demo" },
  openGraph: {
    type: "video.other",
    locale: "es_MX",
    url: "/demo",
    title: `${DEMO_TITLE} · PawNow`,
    description: DEMO_DESCRIPTION,
    images: [
      {
        url: DEMO_POSTER_URL,
        width: DEMO_POSTER_SIZE.width,
        height: DEMO_POSTER_SIZE.height,
        alt: "PawNow: apadrina lomitos rescatados con CoDi",
      },
    ],
    videos: [
      {
        url: DEMO_VIDEO_URL,
        secureUrl: DEMO_VIDEO_URL,
        type: "video/mp4",
        width: DEMO_VIDEO_SIZE.width,
        height: DEMO_VIDEO_SIZE.height,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${DEMO_TITLE} · PawNow`,
    description: DEMO_DESCRIPTION,
    images: [DEMO_POSTER_URL],
  },
};

export default function DemoPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-20 pt-10 md:pt-14">
      <Reveal>
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-600">
            Demo · {DEMO_DURATION_LABEL}
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-cafe-900 sm:text-5xl">{DEMO_TITLE}</h1>
          <p className="mt-4 text-lg text-cafe-600">
            Eliges a tu lomito, pagas con CoDi desde la app de tu banco y ves cómo la página
            reacciona en cuanto llega el pago.
          </p>
        </header>
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <DemoVideo />
      </Reveal>

      <Reveal delay={0.15}>
        <p className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2 rounded-2xl bg-brand-100 px-5 py-3 text-center font-bold text-brand-700">
          <CheckIcon width={20} height={20} className="mt-0.5 shrink-0" />
          <span>
            El pago que ves es real: $1 con CoDi, desde Banorte, con el concepto «PawNow Canela».
          </span>
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/#lomitos" className={buttonStyles("primary", "lg")}>
            Apadrinar un lomito
          </Link>
          <Link href="/#como-funciona" className={buttonStyles("secondary", "lg")}>
            Cómo funciona
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
