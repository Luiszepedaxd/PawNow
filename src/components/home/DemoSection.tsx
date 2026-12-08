import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { DemoVideo } from "@/components/home/DemoVideo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonStyles } from "@/components/ui/button-styles";
import { DEMO_DURATION_LABEL } from "@/lib/demo";

/** Demo en video, justo después de "¿Qué es PawNow?". */
export function DemoSection() {
  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="mx-auto max-w-5xl px-5 pb-20"
    >
      <Reveal>
        <SectionHeading
          id="demo-title"
          eyebrow="Demo"
          title="Mira cómo funciona PawNow"
          description={`Del cobro con CoDi a la barra que sube, en ${DEMO_DURATION_LABEL}.`}
        />
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <DemoVideo />
        <div className="mt-6 flex justify-center">
          <Link href="/demo" className={buttonStyles("ghost", "md")}>
            Ver la demo completa
            <ArrowRightIcon width={18} height={18} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
