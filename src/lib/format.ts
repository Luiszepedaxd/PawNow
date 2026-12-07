const mxnFormatter = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

/** 2500 -> "$2,500" */
export function formatMxn(amount: number): string {
  return mxnFormatter.format(amount);
}

const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-11-28" -> "28 nov 2026" */
export function formatDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return dateFormatter.format(parsed).replace(/\./g, "");
}

/** "hembra" -> "Hembra" */
export function formatSex(sex: "macho" | "hembra"): string {
  return sex === "hembra" ? "Hembra" : "Macho";
}

/** 1 -> "1 padrino", 3 -> "3 padrinos" */
export function formatSponsorCount(count: number): string {
  return count === 1 ? "1 padrino" : `${count} padrinos`;
}
