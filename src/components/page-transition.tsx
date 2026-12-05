import { ViewTransition } from "react";
import { Mark } from "@/components/brand/marks";
import type { ProductSlug } from "@/data/ecosystem";

/**
 * Wraps the content of a route. When a <Link> navigation swaps one page for
 * another, the old page leaves quickly and the new one rises in. The header is
 * anchored separately in CSS so it does not move.
 *
 * Browser Back and Forward do not animate; React skips view transitions there
 * so scroll and form restoration keep working.
 */
export function PageTransition({
  children,
  product,
}: {
  children: React.ReactNode;
  product?: ProductSlug;
}) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div data-product={product}>{children}</div>
    </ViewTransition>
  );
}

/**
 * A product mark that travels between pages: from a link on one page to the
 * hero of the product page. Each name may appear once per page.
 */
export function TravelMark({
  slug,
  size,
  tone,
  className,
}: {
  slug: ProductSlug;
  size: number;
  tone?: "color" | "bright" | "mono";
  className?: string;
}) {
  return (
    <ViewTransition name={`mark-${slug}`} share="morph" default="none">
      <span className={`inline-flex ${className ?? ""}`}>
        <Mark name={slug} size={size} tone={tone} />
      </span>
    </ViewTransition>
  );
}
