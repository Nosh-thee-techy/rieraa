import type { Metadata } from "next";
import { BoundaryTally, EvidenceLedger } from "@/components/evidence-ledger";
import { PageTransition } from "@/components/page-transition";
import { brand } from "@/data/brand";

export const metadata: Metadata = {
  title: "Evidence",
  description: "Filterable ledger of hackathon placements, forum evaluation, architecture, backtests, and demos.",
};

const i = (index: number) => ({ "--i": index }) as React.CSSProperties;

export default function EvidencePage() {
  return (
    <PageTransition>
      <header className="shell pt-14 lg:pt-20">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="kicker rise" style={i(0)}>
              Proof ledger
            </p>
            <h1 className="h-page rise mt-6" style={i(1)}>
              What is recorded, and what is still a prototype
            </h1>
          </div>
          <div className="self-end lg:col-span-5">
            <p className="rise text-fg-muted" style={i(2)}>
              Filter by product, category, or words in the record. Validated milestones are the IGAD Hackathon 2026
              placement and the GHACOF74 evaluation. Seeded demos, the testnet escrow, and the sign-language preview
              are marked prototype or methodology. Records without a public URL say so.
            </p>
          </div>
        </div>
        <div className="mt-12 lg:mt-16">
          <BoundaryTally />
        </div>
      </header>

      <div className="shell pt-12 pb-[var(--section)] lg:pt-16">
        <EvidenceLedger />
      </div>

      <section className="on-night" aria-label="Brand promise">
        <div className="shell pad-sm">
          <blockquote className="quote m-0 max-w-[24ch]" data-reveal>
            <p className="m-0">{brand.promise}</p>
          </blockquote>
        </div>
      </section>
    </PageTransition>
  );
}
