"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  boundaryLabels,
  categoryLabels,
  evidence,
  evidenceCategories,
  evidenceProducts,
  productLabels,
  type EvidenceCategory,
  type EvidenceProduct,
} from "@/data/ecosystem";

export function EvidenceLedger() {
  const [product, setProduct] = useState<EvidenceProduct | "all">("all");
  const [category, setCategory] = useState<EvidenceCategory | "all">("all");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return evidence.filter((item) => {
      if (product !== "all" && item.product !== product) return false;
      if (category !== "all" && item.category !== category) return false;
      if (!needle) return true;
      const haystack = `${item.title} ${item.summary} ${item.sourceNote} ${item.dateLabel}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [product, category, query]);

  return (
    <div>
      <form className="grid gap-3 border border-line bg-card p-4 md:grid-cols-3" onSubmit={(event) => event.preventDefault()}>
        <label className="text-sm">
          Product
          <select
            className="mt-1 w-full border border-line bg-paper px-2 py-2"
            value={product}
            onChange={(event) => setProduct(event.target.value as EvidenceProduct | "all")}
          >
            <option value="all">All</option>
            {evidenceProducts.map((option) => (
              <option key={option} value={option}>
                {productLabels[option]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Category
          <select
            className="mt-1 w-full border border-line bg-paper px-2 py-2"
            value={category}
            onChange={(event) => setCategory(event.target.value as EvidenceCategory | "all")}
          >
            <option value="all">All</option>
            {evidenceCategories.map((option) => (
              <option key={option} value={option}>
                {categoryLabels[option]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Search
          <input
            className="mt-1 w-full border border-line bg-paper px-2 py-2"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Hackathon, radar, USSD..."
            maxLength={200}
          />
        </label>
      </form>
      <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-muted">
        {items.length} record{items.length === 1 ? "" : "s"}
      </p>
      <div className="mt-3 border-t border-ink">
        {items.length === 0 ? (
          <p className="py-8 text-muted">No records match those filters.</p>
        ) : (
          items.map((item) => (
            <article id={item.id} key={item.id} className="grid gap-3 border-b border-line py-5 md:grid-cols-[9rem_minmax(0,1fr)_11rem]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{item.dateLabel}</p>
                <p className="mt-2 text-sm">{categoryLabels[item.category]}</p>
                <p className="text-sm text-muted">{productLabels[item.product]}</p>
              </div>
              <div>
                <h2 className="font-serif text-2xl leading-snug">
                  <a href={`#${item.id}`} className="text-ink no-underline">
                    {item.title}
                  </a>
                </h2>
                <p className="mt-2 text-sm leading-6">{item.summary}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{item.sourceNote}</p>
                {item.product !== "ecosystem" ? (
                  <Link href={`/${item.product}`} className="mt-2 inline-block text-sm text-forest">
                    Open {productLabels[item.product]}
                  </Link>
                ) : item.id === "sign-language-avatars" ? (
                  <Link href="/accessibility" className="mt-2 inline-block text-sm text-forest">
                    Open sign language
                  </Link>
                ) : (
                  <Link href="/#intertwine" className="mt-2 inline-block text-sm text-forest">
                    Read the shared loop
                  </Link>
                )}
              </div>
              <p className="badge h-fit w-fit">{boundaryLabels[item.claimBoundary]}</p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
