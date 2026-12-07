import { ChartIcon, CheckIcon, HeartIcon, PhoneIcon } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    title: "La rescatista publica a su lomito",
    text: "Cuenta su historia y lo que necesita: croquetas, vacunas o una cirugía.",
    Icon: HeartIcon,
  },
  {
    title: "Tú donas con CoDi",
    text: "Desde la app de tu banco, en segundos y sin comisiones.",
    Icon: PhoneIcon,
  },
  {
    title: "Ves todo lo que pasa",
    text: "Facturas, avances y, con suerte, el final feliz: su adopción.",
    Icon: ChartIcon,
  },
];

const TRUST = [
  "Rescatista verificada",
  "Veterinarias certificadas con factura",
  "Seguimiento de cada lomito",
];

/** "¿Qué es PawNow?": el proyecto de un vistazo (pitch, problema, pasos y confianza). */
export function WhatIsPawNow() {
  return (
    <section
      id="que-es"
      aria-labelledby="que-es-title"
      className="mx-auto max-w-6xl px-5 py-20"
    >
      <Reveal>
        <SectionHeading
          id="que-es-title"
          eyebrow="¿Qué es PawNow?"
          title="Apadrina lomitos rescatados y sabe qué pasó con ellos"
          description="Apadrinas a un lomito rescatado y pagas con CoDi. La rescatista recibe el dinero y comprueba cada peso con facturas de veterinarias certificadas."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <Reveal>
          <div className="h-full rounded-3xl bg-cafe-900 p-7 text-cream-100">
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-coral-300">
              El problema
            </p>
            <p className="mt-3 text-lg">
              Hoy, quien dona casi nunca se entera de qué pasó con el lomito: si se
              recuperó, si fue adoptado o qué pasó con él.
            </p>
            <p className="mt-3 text-lg font-bold text-cream-50">
              PawNow lo arregla dándole seguimiento a cada lomito, de principio a fin.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="h-full rounded-3xl bg-white p-7 shadow-soft ring-1 ring-cafe-900/10">
            <h3 className="text-xl font-semibold">Cómo funciona</h3>
            <ol className="mt-5 grid gap-5 sm:grid-cols-3">
              {STEPS.map(({ title, text, Icon }, index) => (
                <li key={title}>
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-600 font-display font-semibold text-white"
                    >
                      {index + 1}
                    </span>
                    <Icon width={24} height={24} className="text-brand-600" />
                  </div>
                  <p className="mt-3 font-display text-lg font-semibold">
                    <span className="sr-only">Paso {index + 1}: </span>
                    {title}
                  </p>
                  <p className="mt-1 text-cafe-600">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.15}>
        <ul aria-label="Por qué confiar en PawNow" className="mt-6 flex flex-wrap justify-center gap-3">
          {TRUST.map((text) => (
            <li
              key={text}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-4 py-2 text-sm font-extrabold text-brand-700"
            >
              <CheckIcon width={16} height={16} />
              {text}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
