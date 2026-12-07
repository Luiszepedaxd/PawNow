interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  /** "dark" para usar sobre fondos café. */
  tone?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "center",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p
        className={`text-sm font-extrabold uppercase tracking-[0.14em] ${
          dark ? "text-coral-300" : "text-brand-600"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-3 text-3xl font-semibold sm:text-4xl ${
          dark ? "text-cream-50" : "text-cafe-900"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-lg ${dark ? "text-cream-200" : "text-cafe-600"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
