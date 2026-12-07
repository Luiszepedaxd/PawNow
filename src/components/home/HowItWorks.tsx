import { ChartIcon, HeartIcon, PhoneIcon } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STEPS = [
  {
    title: "Elige un lomito",
    text: "Conoce su historia y su meta del mes. Todos tienen mucho amor por dar (y hambre, casi siempre).",
    Icon: HeartIcon,
  },
  {
    title: "Dona con CoDi",
    text: "Escoge cuánto: $20 ya es una croqueta feliz. Pagas desde la app de tu banco, sin tarjetas ni registros.",
    Icon: PhoneIcon,
  },
  {
    title: "Mira su meta llenarse",
    text: "Tu donativo llega al instante, la barra de la meta se llena en vivo y apareces como padrino.",
    Icon: ChartIcon,
  },
];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="mx-auto max-w-6xl px-5 py-20"
    >
      <Reveal>
        <SectionHeading
          id="como-funciona-title"
          eyebrow="Cómo funciona"
          title="Tres pasos y ya eres padrino"
          description="Más fácil que pedir un taco por WhatsApp."
        />
      </Reveal>

      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {STEPS.map(({ title, text, Icon }, index) => (
          <li key={title}>
            <Reveal delay={index * 0.1} className="h-full">
              <div className="relative h-full rounded-3xl bg-white p-7 shadow-soft ring-1 ring-cafe-900/10">
                <span
                  aria-hidden
                  className="absolute -top-5 left-7 flex size-11 items-center justify-center rounded-full bg-brand-600 font-display text-xl font-semibold text-white ring-4 ring-cream-50"
                >
                  {index + 1}
                </span>
                <span className="mt-3 flex size-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon width={28} height={28} />
                </span>
                <h3 className="mt-5 text-2xl font-semibold">
                  <span className="sr-only">Paso {index + 1}: </span>
                  {title}
                </h3>
                <p className="mt-2 text-cafe-600">{text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
