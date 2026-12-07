import { getAllDogs } from "@/data/dogs";
import { ANONYMOUS_SPONSOR_NAME } from "@/lib/donation-rules";
import { sb, supabaseConfigured } from "@/lib/supabase";
import type { Dog } from "@/types";

/** Segundos que se cachea el progreso (ISR). Las páginas usan el mismo valor. */
export const PROGRESS_REVALIDATE = 30;

interface ProgressRow {
  id: string;
  slug: string;
  goal_label: string;
  goal_amount: number;
  raised: number;
}
interface PaidRow {
  id: string;
  dog_id: string;
  amount: number;
  sponsor_name: string | null;
}

/**
 * Lomitos de dogs.ts con la meta, lo recaudado y los padrinos REALES de
 * Supabase (vista dog_progress + donativos pagados). Si Supabase no está
 * configurado, falla o aún no tiene al lomito, queda el dato estático de dogs.ts.
 * ponytail: padrinos = últimos 100 pagados en total; si crece, pagina o agrupa por lomito.
 */
export async function getDogsLive(): Promise<Dog[]> {
  const base = getAllDogs();
  if (!supabaseConfigured()) return base;

  try {
    const next = { revalidate: PROGRESS_REVALIDATE };
    const [progress, paid] = await Promise.all([
      sb<ProgressRow[]>("dog_progress?select=id,slug,goal_label,goal_amount,raised", { next }),
      sb<PaidRow[]>(
        "donations?select=id,dog_id,amount,sponsor_name&status=eq.paid&order=paid_at.desc&limit=100",
        { next },
      ),
    ]);
    const bySlug = new Map(progress.map((row) => [row.slug, row]));

    return base.map((dog) => {
      const row = bySlug.get(dog.slug);
      if (!row) return dog;
      return {
        ...dog,
        goal: { title: row.goal_label, amountMxn: Number(row.goal_amount) },
        raisedMxn: Number(row.raised),
        sponsors: paid
          .filter((p) => p.dog_id === row.id)
          .map((p) => ({
            id: p.id,
            name: p.sponsor_name ?? ANONYMOUS_SPONSOR_NAME,
            amountMxn: Number(p.amount),
          })),
      };
    });
  } catch (error) {
    console.error("No se pudo leer el progreso de Supabase; uso dogs.ts", error);
    return base;
  }
}

export async function getDogLive(slug: string): Promise<Dog | undefined> {
  return (await getDogsLive()).find((dog) => dog.slug === slug);
}
