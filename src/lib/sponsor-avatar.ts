const AVATAR_BASE = "https://dqvzdmlemvcsaozwspoj.supabase.co/storage/v1/object/public/avatars";
const AVATAR_COUNT = 15;

/** Avatar (1 de 15) elegido de forma determinista a partir del id del donativo. */
export function sponsorAvatarUrl(donationId: string): string {
  // Un pago recién confirmado en el cliente llega como "live-<id>"; usa el id real.
  const id = donationId.replace(/^live-/, "");
  let hash = 5381;
  for (let i = 0; i < id.length; i++) hash = (Math.imul(hash, 33) ^ id.charCodeAt(i)) >>> 0;
  return `${AVATAR_BASE}/avatar-${String((hash % AVATAR_COUNT) + 1).padStart(2, "0")}.webp`;
}
