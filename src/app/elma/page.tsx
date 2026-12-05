import type { Metadata } from "next";
import { deployments } from "@/config/deployments";
import { DeployBanner } from "@/components/deploy-banner";
import { ElmaWorkspace } from "@/components/elma-workspace";
import { IntertwineSchematic } from "@/components/intertwine";
import { ProductCrosslinks } from "@/components/product-crosslinks";
import { elmaHonestNote, getProduct } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "ELMA",
  description: "Civic transparency before floods and community emergency safety during floods.",
};

export default function ElmaPage() {
  const product = getProduct("elma");
  const deployment = deployments.elma;

  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
          <div>
            <p className="kicker">Civic ledger · two moments</p>
            <h1 className="mt-3 font-serif text-5xl leading-[1.05]">{product.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8">{product.identity}</p>
            <p className="mt-4 max-w-2xl leading-7 text-muted">{product.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a className="btn" href={deployment.deployUrl} target="_blank" rel="noopener noreferrer">
                Launch Product
              </a>
              <a className="btn btn-secondary" href={deployment.repoUrl} target="_blank" rel="noopener noreferrer">
                View Repo
              </a>
            </div>
          </div>
          <DeployBanner slug="elma" tone="paper" />
        </div>
      </header>

      <div className="border-b border-clay bg-card">
        <p className="mx-auto max-w-6xl px-5 py-4 text-sm leading-6">
          <span className="font-medium">Honest scope. </span>
          {elmaHonestNote}
        </p>
      </div>

      <ElmaWorkspace />
      <IntertwineSchematic emphasis="elma" />
      <ProductCrosslinks current="elma" />
    </>
  );
}
