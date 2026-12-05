import Image from "next/image";
import Link from "next/link";
import type { ImageCredit } from "@/data/credits";

/**
 * Every picture on the site goes through one of these two components, so it
 * always carries real alt text, an "Illustrative" tag, and a link to its credit.
 */
export function Figure({
  credit,
  sizes,
  frameClassName,
  className,
  preload = false,
}: {
  credit: ImageCredit;
  sizes: string;
  frameClassName?: string;
  className?: string;
  preload?: boolean;
}) {
  return (
    <figure className={`figure ${className ?? ""}`}>
      <div className={`frame ${frameClassName ?? ""}`}>
        <Image src={credit.src} alt={credit.alt} sizes={sizes} placeholder="blur" preload={preload} fill />
      </div>
      <FigureCaption credit={credit} />
    </figure>
  );
}

export function FigureCaption({ credit, className }: { credit: ImageCredit; className?: string }) {
  return (
    <figcaption className={`figcap ${className ?? ""}`}>
      <span className="tag">Illustrative</span>
      <span>
        {credit.caption}{" "}
        <Link href={`/credits#${credit.id}`} className="link">
          Credit and licence
        </Link>
      </span>
    </figcaption>
  );
}

/** A picture that fills its positioned parent, for full-bleed bands. The caption is placed by the caller. */
export function BleedImage({
  credit,
  sizes,
  preload = false,
  className,
  position,
}: {
  credit: ImageCredit;
  sizes: string;
  preload?: boolean;
  className?: string;
  position?: string;
}) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className ?? ""}`}>
      <Image
        src={credit.src}
        alt={credit.alt}
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        fill
        style={{ objectFit: "cover", objectPosition: position ?? "center" }}
      />
    </div>
  );
}
