import Image from "next/image";

/**
 * A real screenshot of the Bashgino app, framed as a phone.
 *
 * The landing never invents product UI: every demo below is a captured screen
 * from the app itself, served from /public/app-shots. Keep this component the
 * single frame so screenshots stay visually consistent across sections.
 */

interface AppShotProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function AppShot({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 640px) 70vw, 320px",
}: AppShotProps) {
  return (
    <figure className={`relative ${className}`}>
      <div className="relative rounded-[2rem] border-[7px] border-ink bg-ink shadow-[0_24px_60px_-20px_rgba(17,24,39,0.45)] ring-1 ring-black/5">
        <div className="relative overflow-hidden rounded-[1.45rem] bg-surface">
          <Image
            src={src}
            alt={alt}
            width={800}
            height={1544}
            priority={priority}
            sizes={sizes}
            className="h-auto w-full"
          />
        </div>
      </div>
    </figure>
  );
}
