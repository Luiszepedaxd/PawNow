/**
 * Cliente mínimo de Supabase (PostgREST) SOLO para el servidor.
 * Usa SUPABASE_SERVICE_ROLE_KEY, que se salta RLS: jamás la importes desde un
 * componente de cliente ni la pongas en una variable NEXT_PUBLIC_*.
 * ponytail: fetch directo en vez de @supabase/supabase-js; si algún día se
 * necesita auth/realtime, cambia solo este archivo.
 */

export class SupabaseError extends Error {
  readonly status: number;
  /** Código de Postgres (ej. "23505" = violación de unique). */
  readonly code?: string;

  constructor(status: number, message: string, code?: string) {
    super(message);
    this.name = "SupabaseError";
    this.status = status;
    if (code) this.code = code;
  }
}

export function supabaseConfigured(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

type SbInit = Omit<RequestInit, "body"> & {
  body?: unknown;
  /** Con "return=representation" las escrituras regresan las filas. */
  returning?: boolean;
  next?: { revalidate: number };
};

/** `path` es lo que va después de /rest/v1/ (tabla + filtros). */
export async function sb<T>(path: string, init: SbInit = {}): Promise<T> {
  const base = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!base || !key) throw new Error("Supabase no está configurado.");

  const { body, returning, ...rest } = init;
  const response = await fetch(`${base}/rest/v1/${path}`, {
    ...(rest.next ? {} : { cache: "no-store" as const }),
    ...rest,
    headers: {
      apikey: key,
      // Las keys nuevas (sb_secret_...) van solo en apikey; las legacy JWT también en Authorization.
      ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
      "Content-Type": "application/json",
      ...(returning ? { Prefer: "return=representation" } : {}),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const err = (await response.json().catch(() => ({}))) as {
      code?: string;
      message?: string;
    };
    throw new SupabaseError(
      response.status,
      err.message ?? `Supabase respondió ${response.status}`,
      err.code,
    );
  }
  return (response.status === 204 ? [] : await response.json()) as T;
}
