import Link from "next/link";
import { PawIcon } from "@/components/icons";
import { LEGAL_NOTICE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark bg-cafe-900 text-cream-100">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="flex items-center gap-2 font-display text-2xl font-semibold text-cream-50">
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-600 text-white">
                <PawIcon width={20} height={20} />
              </span>
              PawNow
            </p>
            <p className="mt-3 text-cream-200">
              Apadrinar a un lomito debería ser tan fácil como mandar un mensaje.
            </p>
          </div>

          <nav aria-label="Pie de página">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 font-bold">
              <li>
                <Link className="hover:text-white hover:underline" href="/#que-es">
                  ¿Qué es PawNow?
                </Link>
              </li>
              <li>
                <Link className="hover:text-white hover:underline" href="/demo">
                  Demo
                </Link>
              </li>
              <li>
                <Link className="hover:text-white hover:underline" href="/#como-funciona">
                  Cómo funciona
                </Link>
              </li>
              <li>
                <Link className="hover:text-white hover:underline" href="/#lomitos">
                  Lomitos
                </Link>
              </li>
              <li>
                <Link className="hover:text-white hover:underline" href="/#por-que-codi">
                  Por qué CoDi
                </Link>
              </li>
              <li>
                <Link className="hover:text-white hover:underline" href="/#transparencia">
                  Transparencia
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 rounded-2xl border border-cream-100/25 p-5">
          <h2 className="font-display text-lg font-semibold text-cream-50">Aviso importante</h2>
          <p className="mt-2 text-cream-100">{LEGAL_NOTICE}</p>
        </div>

        <p className="mt-6 text-sm text-cream-200">
          Hecho con cariño en México para el Hackatón México 2026.
        </p>
      </div>
    </footer>
  );
}
