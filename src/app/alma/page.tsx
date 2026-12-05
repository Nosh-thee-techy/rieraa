import type { Metadata } from "next";
import Link from "next/link";
import { deployments } from "@/config/deployments";
import { DeployBanner } from "@/components/deploy-banner";
import { IntertwineSchematic } from "@/components/intertwine";
import { ProductCrosslinks } from "@/components/product-crosslinks";
import { SignLanguageStudio } from "@/components/sign-language-studio";
import { almaDualTrigger, almaMatrix, almaOrigin, almaReadinessStages, almaSignNote, getProduct } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "ALMA",
  description:
    "Dual-trigger flood early warning and proactive climate resilience for the Omo-Turkana basin.",
};

export default function AlmaPage() {
  const product = getProduct("alma");
  const deployment = deployments.alma;

  return (
    <>
      <section className="grid lg:grid-cols-2">
        <div className="bg-forest px-5 py-14 text-paper lg:px-10 lg:py-16">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-mist">Early warning command</p>
          <h1 className="mt-4 font-serif text-5xl leading-[1.05]">{product.name}</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-mist">{product.identity}</p>
          <p className="mt-4 max-w-xl leading-7">{product.summary}</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="border-t border-white/20 pt-3">
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-mist">IGAD Hackathon 2026</dt>
              <dd className="mt-1 font-serif text-2xl">4th of 334</dd>
            </div>
            <div className="border-t border-white/20 pt-3">
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-mist">GHACOF74</dt>
              <dd className="mt-1 font-serif text-2xl">Kigali, in person</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-2">
            <a className="btn btn-light" href={deployment.deployUrl} target="_blank" rel="noopener noreferrer">
              Launch Product
            </a>
            <a className="btn btn-light" href={deployment.repoUrl} target="_blank" rel="noopener noreferrer">
              View Repo
            </a>
            <Link className="btn btn-light" href="/evidence#igad-hackathon-2026">
              Proof ledger
            </Link>
          </div>
          <div className="mt-8">
            <DeployBanner slug="alma" tone="forest" />
          </div>
        </div>

        <div className="bg-paper-deep/50 px-5 py-10 lg:px-8">
          <p className="kicker">Live-style matrix</p>
          <h2 className="mt-2 font-serif text-3xl">Early warning and proactive readiness</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {almaReadinessStages.map((stage) => (
              <p key={stage.stage} className="border border-line bg-card px-3 py-2 text-sm">
                <span className="font-medium">{stage.stage}.</span> {stage.detail}
              </p>
            ))}
          </div>
          <table className="data-table mt-4 bg-card">
            <caption className="px-3 py-3 text-left font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">
              Trigger conditions and readiness move
            </caption>
            <thead>
              <tr>
                <th>Trigger</th>
                <th>What is watched</th>
                <th>Readiness move</th>
              </tr>
            </thead>
            <tbody>
              {almaMatrix.map((row) => (
                <tr key={row.trigger}>
                  <td className="font-medium">{row.trigger}</td>
                  <td>{row.watches}</td>
                  <td>{row.readiness}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6">
            <p className="kicker">Alert preview</p>
            <div className="mt-3">
              <SignLanguageStudio mode="compact" initialPresetId="flood-alert" />
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">{almaSignNote}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div>
          <p className="kicker">Origin and regional validation</p>
          <div className="mt-4 flex flex-col gap-4 text-lg leading-8">
            {almaOrigin.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h2 className="mt-12 font-serif text-3xl">Dual-trigger logic</h2>
          <ol className="mt-4">
            {almaDualTrigger.map((step, index) => (
              <li key={step} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3 border-t border-line py-4">
                <span className="font-serif text-2xl text-forest">0{index + 1}</span>
                <p className="self-center leading-7">{step}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside className="border border-line bg-card p-5 h-fit">
          <p className="kicker">Sign language</p>
          <p className="mt-3 text-sm leading-6">{almaSignNote}</p>
          <Link href="/accessibility" className="mt-4 inline-block text-sm text-forest">
            Open the studio
          </Link>
        </aside>
      </section>

      <IntertwineSchematic emphasis="alma" />
      <ProductCrosslinks current="alma" />
    </>
  );
}
