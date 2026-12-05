import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TravelMark } from "@/components/page-transition";
import { productLines } from "@/data/brand";
import { getProduct, products, type ProductSlug } from "@/data/ecosystem";

export function ProductCrosslinks({ current }: { current: ProductSlug }) {
  const others = products.filter((product) => product.slug !== current);
  const here = getProduct(current);

  return (
    <aside className="on-light border-t border-line bg-paper-deep" aria-labelledby="continue-title">
      <div className="shell pad-sm">
        <p className="kicker" style={{ "--accent-text": "var(--ink)" } as React.CSSProperties}>
          Continue
        </p>
        <h2 id="continue-title" className="h-sub mt-4">
          From {here.name} into the rest of the suite
        </h2>
      </div>
      <div className="grid border-t border-line md:grid-cols-2">
        {others.map((product, index) => (
          <Link
            key={product.slug}
            href={`/${product.slug}`}
            data-product={product.slug}
            className={`tile tile-fill px-[var(--gutter)] py-10 md:py-14 ${index === 0 ? "border-b border-line md:border-r md:border-b-0" : ""}`}
          >
            <div className="flex items-start justify-between gap-6">
              <TravelMark slug={product.slug} size={56} className="tile-mark" />
              <ArrowUpRight size={28} className="tile-arrow flex-none" aria-hidden="true" />
            </div>
            <p className="label mt-8" style={{ color: "var(--fg-muted)" }}>
              {productLines[product.slug].verb} · {product.focus}
            </p>
            <p className="h-section mt-2">{product.name}</p>
            <p className="measure mt-3" style={{ color: "var(--fg-muted)" }}>
              {productLines[product.slug].line}
            </p>
          </Link>
        ))}
      </div>
    </aside>
  );
}
