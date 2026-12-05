import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Mark } from "@/components/brand/marks";
import { products } from "@/data/ecosystem";

export default function NotFound() {
  return (
    <div className="shell pad">
      <p className="kicker">Not found</p>
      <p className="numeral mt-6 text-fg-muted" aria-hidden="true">
        404
      </p>
      <h1 className="h-section mt-8">This page is not in the hub.</h1>
      <p className="lead mt-4 max-w-[50ch] text-fg-muted">
        The suite routes are the hub, ALMA, ELMA, Aetheris, evidence, and sign language.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn">
          Back to the hub
          <ArrowRight size={18} className="nudge" aria-hidden="true" />
        </Link>
        {products.map((product) => (
          <Link key={product.slug} href={`/${product.slug}`} className="btn btn-ghost">
            <Mark name={product.slug} size={20} />
            {product.name}
          </Link>
        ))}
        <Link href="/evidence" className="btn btn-ghost">
          Evidence
        </Link>
        <Link href="/accessibility" className="btn btn-ghost">
          Sign language
        </Link>
      </div>
    </div>
  );
}
