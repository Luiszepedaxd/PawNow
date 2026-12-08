import Link from "next/link";
import { PawIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui/button-styles";

const NAV_LINKS = [
  { href: "/#que-es", label: "¿Qué es PawNow?" },
  { href: "/demo", label: "Demo" },
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#lomitos", label: "Lomitos" },
  { href: "/#por-que-codi", label: "Por qué CoDi" },
  { href: "/#transparencia", label: "Transparencia" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-cafe-900/10 bg-cream-50/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-2xl font-semibold text-cafe-900"
          aria-label="PawNow, ir al inicio"
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-brand-600 text-white">
            <PawIcon width={20} height={20} />
          </span>
          PawNow
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 font-bold text-cafe-700 transition-colors hover:bg-cream-200 hover:text-cafe-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link href="/demo" className={buttonStyles("ghost", "md", "text-sm sm:text-base xl:hidden")}>
            Demo
          </Link>
          <Link href="/#lomitos" className={buttonStyles("primary", "md", "text-sm sm:text-base")}>
            Apadrinar
          </Link>
        </div>
      </div>
    </header>
  );
}
