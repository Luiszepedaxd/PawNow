import Image from "next/image";
import type { DogPhoto } from "@/types";

interface DogImageProps {
  photo: DogPhoto;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Imagen que llena a su contenedor (que debe ser `relative` y tener proporción).
 * Los SVG de ejemplo no pasan por el optimizador; tus fotos jpg/png/webp sí.
 */
export function DogImage({ photo, sizes, priority = false, className = "object-cover" }: DogImageProps) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={photo.src.toLowerCase().endsWith(".svg")}
      className={className}
    />
  );
}
