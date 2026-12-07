import { BankIcon, BoltIcon, NoFeeIcon } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const REASONS = [
  {
    title: "Instantáneo",
    text: "Pagas y el dinero llega en segundos. Tu lomito no espera a que «se refleje en un par de días hábiles».",
    Icon: BoltIcon,
  },
  {
    title: "Sin comisión",
    text: "No hay intermediarios que se queden con un pedacito. Lo que dones es lo que recibe la rescatista.",
    Icon: NoFeeIcon,
  },
  {
    title: "De banco a banco",
    text: "Pagas desde la app de tu banco, sin dar datos de tarjeta ni crear cuentas. Del tuyo directo al de ella.",
    Icon: BankIcon,
  },
];

export function WhyCodi() {
  return (
    <section
      id="por-que-codi"
      aria-labelledby="por-que-codi-title"
      className="on-dark bg-cafe-900 py-20"
    >
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading
            id="por-que-codi-title"
            tone="dark"
            eyebrow="Por qué CoDi"
            title="El pago más amigable para un lomito"
            description="CoDi ya viene en la app de tu banco. Si puedes pagar un café, puedes apadrinar a un perrito."
          />
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {REASONS.map(({ title, text, Icon }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.1} className="h-full">
                <div className="h-full rounded-3xl bg-cafe-800 p-7 ring-1 ring-cream-100/15">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-coral-400 text-cafe-900">
                    <Icon width={28} height={28} />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-cream-50">{title}</h3>
                  <p className="mt-2 text-cream-200">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-cream-200">
          CoDi es una plataforma de pagos de Banco de México. PawNow es un proyecto
          independiente y no está afiliado a Banco de México ni a ningún banco.
        </p>
      </div>
    </section>
  );
}
