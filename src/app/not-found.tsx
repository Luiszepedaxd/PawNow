import Link from "next/link";
import { PawIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui/button-styles";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-brand-100 text-brand-600">
        <PawIcon width={40} height={40} />
      </span>
      <h1 className="mt-6 text-4xl font-semibold">Este lomito se nos escapó</h1>
      <p className="mt-3 text-lg text-cafe-600">
        No encontramos la página que buscas. Seguro anda persiguiendo una mariposa.
      </p>
      <Link href="/#lomitos" className={buttonStyles("primary", "lg", "mt-8")}>
        Ver a los lomitos
      </Link>
    </div>
  );
}
