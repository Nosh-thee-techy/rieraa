"use client";

import { startTransition, useMemo, useState, useSyncExternalStore, ViewTransition } from "react";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  BadgeCheck,
  Blocks,
  ChartNoAxesColumn,
  FlaskConical,
  Link2,
  MonitorPlay,
  Presentation,
  Ruler,
  Search,
  Trophy,
  X,
  type LucideIcon,
} from "lucide-react";
import { Mark } from "@/components/brand/marks";
import {
  boundaryLabels,
  categoryLabels,
  claimBoundaries,
  evidence,
  evidenceCategories,
  evidenceProducts,
  productLabels,
  type ClaimBoundary,
  type EvidenceCategory,
  type EvidenceProduct,
} from "@/data/ecosystem";

const categoryIcons: Record<EvidenceCategory, LucideIcon> = {
  hackathon: Trophy,
  forum: Presentation,
  architecture: Blocks,
  backtest: ChartNoAxesColumn,
  demo: MonitorPlay,
  accessibility: Accessibility,
};

const boundaryStyle: Record<ClaimBoundary, { icon: LucideIcon; tone: "ok" | "warn" | "quiet" }> = {
  "validated-milestone": { icon: BadgeCheck, tone: "ok" },
  prototype: { icon: FlaskConical, tone: "warn" },
  methodology: { icon: Ruler, tone: "quiet" },
};

export function BoundaryBadge({ boundary }: { boundary: ClaimBoundary }) {
  const { icon: Icon, tone } = boundaryStyle[boundary];
  return (
    <span className="badge" data-tone={tone}>
      <Icon size={12} aria-hidden="true" />
      {boundaryLabels[boundary]}
    </span>
  );
}

/** How many records sit behind each claim boundary. Counted from the data, not typed in. */
export function BoundaryTally() {
  return (
    <dl className="grid border-t border-fg sm:grid-cols-3 sm:gap-x-6">
      {claimBoundaries.map((boundary, index) => {
        const { icon: Icon } = boundaryStyle[boundary];
        const count = evidence.filter((item) => item.claimBoundary === boundary).length;
        return (
          <div
            key={boundary}
            className={`flex flex-row-reverse items-baseline justify-end gap-4 py-3 sm:flex-col-reverse sm:items-stretch sm:justify-start sm:gap-0 sm:py-0 sm:pt-4 ${index > 0 ? "border-t border-rule sm:border-t-0" : ""}`}
            data-reveal
            style={{ "--i": index } as React.CSSProperties}
          >
            <dt className="label flex items-center gap-2 sm:mt-2">
              <Icon size={14} className="flex-none" aria-hidden="true" />
              {boundaryLabels[boundary]}
            </dt>
            <dd className="numeral-md m-0">{count}</dd>
          </div>
        );
      })}
    </dl>
  );
}

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

/**
 * The record named in the URL hash. CSS `:target` does not update on
 * client-side navigation, so the highlight reads the hash directly.
 */
function useLinkedRecord(): string {
  return useSyncExternalStore(
    subscribeHash,
    () => decodeURIComponent(window.location.hash.slice(1)),
    () => "",
  );
}

export function EvidenceLedger() {
  const linked = useLinkedRecord();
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

  const filtered = product !== "all" || category !== "all" || query.trim().length > 0;

  // Chip changes run as transitions so rows fade and slide to their new places.
  // Typing in the search box stays a plain update so it never lags.
  const pickProduct = (next: EvidenceProduct | "all") => startTransition(() => setProduct(next));
  const pickCategory = (next: EvidenceCategory | "all") => startTransition(() => setCategory(next));
  const clear = () =>
    startTransition(() => {
      setProduct("all");
      setCategory("all");
      setQuery("");
    });

  return (
    <div>
      <form
        className="grid gap-x-12 gap-y-6 border-y border-rule py-6 lg:grid-cols-[minmax(0,1fr)_20rem]"
        onSubmit={(event) => event.preventDefault()}
        role="search"
        aria-label="Filter evidence records"
      >
        <div className="flex flex-col gap-5">
          <fieldset className="m-0 border-0 p-0">
            <legend className="label mb-2.5 p-0">Product</legend>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="chip" aria-pressed={product === "all"} onClick={() => pickProduct("all")}>
                All
              </button>
              {evidenceProducts.map((option) => (
                <button
                  key={option}
                  type="button"
                  className="chip"
                  aria-pressed={product === option}
                  onClick={() => pickProduct(option)}
                >
                  <Mark name={option === "ecosystem" ? "rieraa" : option} size={18} tone="mono" />
                  {productLabels[option]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="m-0 border-0 p-0">
            <legend className="label mb-2.5 p-0">Category</legend>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="chip" aria-pressed={category === "all"} onClick={() => pickCategory("all")}>
                All
              </button>
              {evidenceCategories.map((option) => {
                const Icon = categoryIcons[option];
                return (
                  <button
                    key={option}
                    type="button"
                    className="chip"
                    aria-pressed={category === option}
                    onClick={() => pickCategory(option)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    {categoryLabels[option]}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
        <div>
          <label htmlFor="evidence-search" className="label mb-2.5 block">
            Search
          </label>
          <div className="relative">
            <Search size={18} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
            <input
              id="evidence-search"
              type="search"
              className="field"
              style={{ paddingLeft: "2.5rem" }}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Hackathon, radar, USSD..."
              maxLength={200}
            />
          </div>
        </div>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="label" role="status">
          {items.length} of {evidence.length} record{evidence.length === 1 ? "" : "s"}
        </p>
        {filtered ? (
          <button type="button" className="link-arrow" onClick={clear}>
            <X size={16} aria-hidden="true" />
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="mt-4 border-t border-fg">
        {items.length === 0 ? (
          <p className="muted py-12">No records match those filters.</p>
        ) : (
          items.map((item) => {
            const CategoryIcon = categoryIcons[item.category];
            return (
              <ViewTransition key={item.id} enter="row" exit="row" update="row" default="none">
                <article
                  id={item.id}
                  data-linked={linked === item.id ? "" : undefined}
                  className="record grid gap-x-10 gap-y-4 border-b border-rule py-8 md:grid-cols-[11rem_minmax(0,1fr)]"
                >
                  <div className="flex flex-row flex-wrap items-start gap-x-6 gap-y-2 md:flex-col">
                    <p className="label">{item.dateLabel}</p>
                    <p className="small flex items-center gap-2">
                      <CategoryIcon size={16} className="flex-none text-fg-muted" aria-hidden="true" />
                      {categoryLabels[item.category]}
                    </p>
                    <p className="small flex items-center gap-2">
                      <Mark name={item.product === "ecosystem" ? "rieraa" : item.product} size={18} />
                      {productLabels[item.product]}
                    </p>
                  </div>
                  <div>
                    <BoundaryBadge boundary={item.claimBoundary} />
                    <h2 className="h-sub mt-3">
                      <a href={`#${item.id}`} className="group text-fg no-underline">
                        {item.title}
                        <Link2
                          size={18}
                          className="ml-2 inline align-baseline opacity-0 transition-opacity duration-200 group-hover:opacity-60 group-focus-visible:opacity-60"
                          aria-hidden="true"
                        />
                      </a>
                    </h2>
                    <p className="measure mt-3">{item.summary}</p>
                    <p className="small muted measure mt-3 border-l-2 border-rule pl-4">
                      <span className="label mr-2">Source note</span>
                      {item.sourceNote}
                    </p>
                    {item.product !== "ecosystem" ? (
                      <Link href={`/${item.product}`} className="link-arrow mt-4" data-product={item.product}>
                        Open {productLabels[item.product]}
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    ) : item.id === "sign-language-avatars" ? (
                      <Link href="/accessibility" className="link-arrow mt-4">
                        Open sign language
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    ) : (
                      <Link href="/#intertwine" className="link-arrow mt-4">
                        Read the shared loop
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              </ViewTransition>
            );
          })
        )}
      </div>
    </div>
  );
}
