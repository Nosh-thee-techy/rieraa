import type { Metadata } from "next";
import { EvidenceLedger } from "@/components/evidence-ledger";

export const metadata: Metadata = {
  title: "Evidence",
  description: "Filterable ledger of hackathon placements, forum evaluation, architecture, backtests, and demos.",
};

export default function EvidencePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="kicker">Proof ledger</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.05]">What is recorded, and what is still a prototype</h1>
      <p className="mt-5 max-w-2xl leading-7 text-muted">
        Filter by product, category, or words in the record. Validated milestones are the IGAD Hackathon 2026
        placement and the GHACOF74 evaluation. Seeded demos, the testnet escrow, and the sign-language preview
        are marked prototype or methodology. Records without a public URL say so.
      </p>
      <div className="mt-8">
        <EvidenceLedger />
      </div>
    </div>
  );
}
