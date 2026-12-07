import { Reveal } from "@/components/ui/Reveal";
import { ExampleBadge } from "@/components/ui/ExampleBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate, formatMxn } from "@/lib/format";
import type { TransparencyRow } from "@/lib/transparency";

interface TransparencyProps {
  rows: TransparencyRow[];
  totalMxn: number;
  isExample: boolean;
}

export function Transparency({ rows, totalMxn, isExample }: TransparencyProps) {
  return (
    <section
      id="transparencia"
      aria-labelledby="transparencia-title"
      className="bg-cream-100 py-20"
    >
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <SectionHeading
            id="transparencia-title"
            eyebrow="Transparencia"
            title="En qué se usó el dinero"
            description="Aquí publicamos cada gasto hecho con los donativos, para que veas a dónde fue cada peso."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-cafe-900/10 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cafe-900/10 pb-4">
              <p className="font-bold text-cafe-600">
                Total registrado
                <span className="ml-3 font-display text-3xl font-semibold text-cafe-900">
                  {formatMxn(totalMxn)}
                </span>
              </p>
              {isExample ? <ExampleBadge label="Datos de ejemplo" /> : null}
            </div>

            {rows.length === 0 ? (
              <p className="py-8 text-center text-cafe-600">
                Aún no hay movimientos. Cuando lleguen los primeros donativos, aquí
                verás en qué se usaron.
              </p>
            ) : (
              <ul className="divide-y divide-cafe-900/10">
                {rows.map((row) => (
                  <li
                    key={row.id}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div>
                      <p className="font-bold">{row.concept}</p>
                      <p className="text-sm text-cafe-600">
                        <time dateTime={row.date}>{formatDate(row.date)}</time>
                        {row.dogName ? ` · Para ${row.dogName}` : ""}
                      </p>
                    </div>
                    <p className="font-display text-xl font-semibold sm:text-right">
                      {formatMxn(row.amountMxn)}
                    </p>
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
