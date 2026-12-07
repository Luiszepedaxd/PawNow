import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatCfdi, vetClinics } from "@/data/transparency";
import { formatDate, formatMxn } from "@/lib/format";
import type { DogLedger, TransparencyRow } from "@/lib/transparency";

interface TransparencyProps {
  rows: TransparencyRow[];
  ledgers: DogLedger[];
  totalSpentMxn: number;
  /** Versión para la página de un lomito: sin encabezado grande ni veterinarias. */
  compact?: boolean;
}

/** Cómo evitamos fraudes: la rescatista recibe y comprueba cada peso. */
const ANTI_FRAUD_POINTS = [
  "La rescatista recibe tu donativo y comprueba cada peso con factura (CFDI) de una veterinaria aliada certificada.",
  "Cada gasto trae su factura y una foto de evidencia: el ticket o el lomito en la veterinaria.",
  "Cada lomito muestra cuánto lleva recaudado, cuánto se gastó con factura y cuánto queda disponible.",
  "Si un lomito es adoptado o le pasa algo, lo que sobre se usa en otro lomito de la misma rescatista y aquí lo puedes ver.",
];

/** "En qué se usó el dinero": modelo antifraude, veterinarias aliadas, cuentas por lomito y gastos con factura. */
export function Transparency({ rows, ledgers, totalSpentMxn, compact = false }: TransparencyProps) {
  const headingId = compact ? "gastos-lomito-title" : "transparencia-title";
  return (
    <section
      id={compact ? "gastos" : "transparencia"}
      aria-labelledby={headingId}
      className={compact ? "mt-12" : "bg-cream-100 py-20"}
    >
      <div className={compact ? "" : "mx-auto max-w-3xl px-5"}>
        {compact ? (
          <h2 id={headingId} className="text-2xl font-semibold">
            En qué se usó el dinero de {ledgers[0]?.name}
          </h2>
        ) : (
          <Reveal>
            <SectionHeading
              id={headingId}
              eyebrow="Transparencia"
              title="En qué se usó el dinero"
              description="Aquí publicamos cada gasto hecho con los donativos, con su factura y su evidencia, para que veas a dónde fue cada peso."
            />
          </Reveal>
        )}

        {compact ? null : (
        <Reveal delay={0.05}>
          <div className="mt-8 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-cafe-900/10 sm:p-7">
            <h3 className="text-xl font-semibold">Cómo evitamos fraudes</h3>
            <ul className="mt-4 space-y-3 text-cafe-700">
              {ANTI_FRAUD_POINTS.map((text) => (
                <li key={text} className="flex gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    <CheckIcon width={16} height={16} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        )}

        {compact ? null : (
          <Reveal delay={0.1}>
            <h3 className="mt-12 text-center text-2xl font-semibold">Veterinarias aliadas</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {vetClinics.map((clinic) => (
                <li
                  key={clinic.slug}
                  className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-cafe-900/10"
                >
                  <p className="font-display text-lg font-semibold">{clinic.name}</p>
                  <p className="text-sm text-cafe-600">{clinic.neighborhood}</p>
                  <p className="mt-2 text-sm text-cafe-700">{clinic.vetName}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-extrabold text-brand-700">
                    <CheckIcon width={14} height={14} />
                    Cédula {clinic.cedulaMasked} · verificada
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        <Reveal delay={0.1}>
          <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-cafe-900/10">
            {compact ? null : (
              <h3 className="px-5 pt-5 text-xl font-semibold sm:px-7">Cuentas por lomito</h3>
            )}
            <table className="mt-2 w-full text-left text-[0.8rem] sm:text-base">
              <caption className="sr-only">
                Recaudado, gastado comprobado con factura y disponible por lomito
              </caption>
              <thead>
                <tr className="border-b border-cafe-900/10 text-[0.7rem] font-extrabold uppercase tracking-wide text-cafe-600 sm:text-xs">
                  <th scope="col" className="py-3 pl-4 pr-1 sm:px-7">Lomito</th>
                  <th scope="col" className="px-1.5 py-3 text-right sm:px-2">Recaudado</th>
                  <th scope="col" className="px-1.5 py-3 text-right sm:px-2">Gastado comprobado</th>
                  <th scope="col" className="py-3 pl-1.5 pr-4 text-right sm:px-7">Disponible</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cafe-900/10">
                {ledgers.map((ledger) => (
                  <tr key={ledger.slug}>
                    <th scope="row" className="py-3 pl-4 pr-1 font-bold sm:px-7">
                      {compact ? (
                        ledger.name
                      ) : (
                        <Link href={`/lomitos/${ledger.slug}`} className="hover:underline">
                          {ledger.name}
                        </Link>
                      )}
                      {ledger.completed ? (
                        <span className="block text-xs font-bold text-brand-700">Meta cumplida</span>
                      ) : null}
                    </th>
                    <td className="px-1.5 py-3 text-right sm:px-2">{formatMxn(ledger.raisedMxn)}</td>
                    <td className="px-1.5 py-3 text-right sm:px-2">{formatMxn(ledger.spentMxn)}</td>
                    <td className="py-3 pl-1.5 pr-4 text-right font-bold sm:px-7">
                      {formatMxn(ledger.availableMxn)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-cafe-900/10 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cafe-900/10 pb-4">
              <p className="font-bold text-cafe-600">
                Total comprobado con factura
                <span className="ml-3 font-display text-3xl font-semibold text-cafe-900">
                  {formatMxn(totalSpentMxn)}
                </span>
              </p>
            </div>

            {rows.length === 0 ? (
              <p className="py-8 text-center text-cafe-600">
                Aún no hay gastos registrados. Aquí verás cada gasto con su factura.
              </p>
            ) : (
              <ul className="divide-y divide-cafe-900/10">
                {rows.map((row) => (
                  <li key={row.id} className="flex gap-4 py-4">
                    <a
                      href={row.evidence.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block size-20 shrink-0 overflow-hidden rounded-2xl bg-cream-200 ring-1 ring-cafe-900/10 sm:size-24"
                    >
                      <Image
                        src={row.evidence.src}
                        alt={row.evidence.alt}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                      <span className="sr-only"> (abre la evidencia en otra pestaña)</span>
                    </a>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="font-bold">{row.concept}</p>
                        <p className="font-display text-xl font-semibold">
                          {formatMxn(row.amountMxn)}
                        </p>
                      </div>
                      <p className="text-sm text-cafe-600">
                        <time dateTime={row.date}>{formatDate(row.date)}</time>
                        {row.dogName && !compact ? ` · Para ${row.dogName}` : ""}
                      </p>
                      {row.clinic ? (
                        <p className="mt-1 text-sm text-cafe-700">
                          {row.clinic.name} · {row.clinic.neighborhood}
                        </p>
                      ) : null}
                      <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-cream-100 px-2.5 py-0.5 text-xs font-bold text-cafe-700">
                        <CheckIcon width={14} height={14} />
                        Factura CFDI {formatCfdi(row.cfdi)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
