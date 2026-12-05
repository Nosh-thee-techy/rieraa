import type { ProductSlug } from "@/data/ecosystem";
import { WORDMARK_PATH } from "@/components/brand/wordmark-path";

/**
 * The Rieraa mark family.
 *
 * One rule: every product mark is the same waterline plus the instrument that reads it.
 *   ALMA      two signal arcs over a point    (two triggers, one warning)
 *   ELMA      two ledger rules and a flag dot (paper against field)
 *   Aetheris  two circles with a shared lens  (two sources that must agree)
 * The parent mark is three waterlines widening like a delta, one per product.
 *
 * All four sit on a 48 unit grid with a 3.25 unit round stroke.
 * Standalone copies live in `public/brand/`.
 */

export type MarkName = ProductSlug | "rieraa";

type MarkProps = {
  name: MarkName;
  size?: number;
  /** "color" for light surfaces, "bright" for dark surfaces, "mono" inherits currentColor. */
  tone?: "color" | "bright" | "mono";
  className?: string;
  title?: string;
};

const WAVE = "M6 37c4-4 8-4 12 0s8 4 12 0 8-4 12 0";

const palette = {
  color: { alma: "var(--alma)", elma: "var(--elma-mark)", aetheris: "var(--aetheris)", body: "var(--ink)" },
  bright: {
    alma: "var(--alma-bright)",
    elma: "var(--elma-bright)",
    aetheris: "var(--aetheris-bright)",
    body: "var(--on-dark)",
  },
  mono: { alma: "currentColor", elma: "currentColor", aetheris: "currentColor", body: "currentColor" },
} as const;

/** The strokes of a mark, without the outer <svg>. Used inside diagrams. */
export function MarkGlyph({ name, tone = "color" }: { name: MarkName; tone?: "color" | "bright" | "mono" }) {
  const c = palette[tone];
  return (
    <g fill="none" strokeWidth={3.25} strokeLinecap="round" strokeLinejoin="round">
      {name === "rieraa" ? (
        <>
          <path d="M18 13c4-4 8-4 12 0" stroke={c.alma} />
          <path d="M12 25c4-4 8-4 12 0s8 4 12 0" stroke={c.elma} />
          <path d={WAVE} stroke={c.aetheris} />
        </>
      ) : null}
      {name === "alma" ? (
        <>
          <path d="M11 25a13 13 0 0 1 26 0" stroke={c.body} />
          <path d="M17 25a7 7 0 0 1 14 0" stroke={c.body} />
          <circle cx="24" cy="25" r="2.6" fill={c.alma} />
          <path d={WAVE} stroke={c.alma} />
        </>
      ) : null}
      {name === "elma" ? (
        <>
          <path d="M9 13h30" stroke={c.body} />
          <path d="M9 23h16" stroke={c.body} />
          <circle cx="34" cy="23" r="2.8" fill={c.elma} />
          <path d={WAVE} stroke={c.elma} />
        </>
      ) : null}
      {name === "aetheris" ? (
        <>
          <path d="M24 10.88a9 9 0 0 1 0 14.24a9 9 0 0 1 0-14.24z" fill={c.aetheris} />
          <circle cx="18.5" cy="18" r="9" stroke={c.body} />
          <circle cx="29.5" cy="18" r="9" stroke={c.body} />
          <path d={WAVE} stroke={c.aetheris} />
        </>
      ) : null}
    </g>
  );
}

export function Mark({ name, size = 32, tone = "color", className, title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <MarkGlyph name={name} tone={tone} />
    </svg>
  );
}

/** Parent lockup: mark plus the outlined "Rieraa" wordmark. */
export function Logo({
  tone = "color",
  height = 30,
  className,
}: {
  tone?: "color" | "bright";
  height?: number;
  className?: string;
}) {
  const width = (height * 168) / 48;
  return (
    <span className={`logo ${className ?? ""}`}>
      <svg viewBox="0 0 168 48" width={width} height={height} role="img" aria-label="Rieraa" focusable="false">
        <g fill="none" strokeWidth={3.25} strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 13c4-4 8-4 12 0" stroke={palette[tone].alma} />
          <path d="M12 25c4-4 8-4 12 0s8 4 12 0" stroke={palette[tone].elma} />
          <path d={WAVE} stroke={palette[tone].aetheris} />
        </g>
        <path d={WORDMARK_PATH} transform="translate(56 36)" fill={palette[tone].body} />
      </svg>
    </span>
  );
}
