import { DogImage } from "@/components/ui/DogImage";
import { formatDate } from "@/lib/format";
import type { DogUpdate } from "@/types";

interface DogTimelineProps {
  dogName: string;
  updates: DogUpdate[];
}

/** Línea de tiempo del lomito: qué ha pasado con él, con fecha y foto cuando hay. */
export function DogTimeline({ dogName, updates }: DogTimelineProps) {
  if (updates.length === 0) return null;
  return (
    <section aria-labelledby="avances-title" className="mt-12">
      <h2 id="avances-title" className="text-2xl font-semibold">
        Así va {dogName}
      </h2>
      <ol className="mt-5 space-y-6 border-l-2 border-cream-300 pl-6">
        {updates.map((update) => (
          <li key={`${update.date}-${update.title}`} className="relative">
            <span
              aria-hidden
              className="absolute -left-[1.95rem] top-1.5 size-3.5 rounded-full bg-brand-600 ring-4 ring-cream-50"
            />
            <p className="text-sm font-bold text-cafe-600">
              <time dateTime={update.date}>{formatDate(update.date)}</time>
            </p>
            <p className="font-display text-lg font-semibold">{update.title}</p>
            {update.detail ? <p className="text-cafe-700">{update.detail}</p> : null}
            {update.photo ? (
              <div className="relative mt-3 aspect-[4/3] w-full max-w-xs overflow-hidden rounded-2xl bg-cream-200 ring-1 ring-cafe-900/10">
                <DogImage photo={update.photo} sizes="(min-width: 640px) 320px, 80vw" />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
