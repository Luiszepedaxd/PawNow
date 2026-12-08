import { DEMO_POSTER_URL, DEMO_VIDEO_URL } from "@/lib/demo";

interface DemoVideoProps {
  className?: string;
}

/** Reproductor nativo del video de demo (sin autoplay; carga solo los metadatos). */
export function DemoVideo({ className = "" }: DemoVideoProps) {
  return (
    <div
      className={`overflow-hidden rounded-3xl bg-cafe-900 shadow-soft ring-1 ring-cafe-900/10 ${className}`.trim()}
    >
      <video
        className="aspect-video w-full bg-cafe-900"
        controls
        playsInline
        preload="metadata"
        poster={DEMO_POSTER_URL}
        aria-label="Video: cómo funciona PawNow, de elegir a tu lomito a ver cómo se actualiza su meta"
      >
        <source src={DEMO_VIDEO_URL} type="video/mp4" />
        Tu navegador no puede reproducir el video.{" "}
        <a href={DEMO_VIDEO_URL} className="underline">
          Descárgalo aquí
        </a>
        .
      </video>
    </div>
  );
}
