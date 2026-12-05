import Link from "next/link";
import { getProduct, products, type ProductSlug } from "@/data/ecosystem";

export function ProductCrosslinks({ current }: { current: ProductSlug }) {
  const others = products.filter((product) => product.slug !== current);
  const here = getProduct(current);

  return (
    <aside className="border-t border-line bg-paper-deep/40">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <p className="kicker">Continue</p>
        <h2 className="mt-2 font-serif text-3xl">From {here.name} into the rest of the suite</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {others.map((product) => (
            <Link key={product.slug} href={`/${product.slug}`} className="border border-line bg-card p-5 no-underline">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{product.name}</p>
              <p className="mt-2 font-serif text-2xl text-ink">{product.focus}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{product.identity}</p>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
