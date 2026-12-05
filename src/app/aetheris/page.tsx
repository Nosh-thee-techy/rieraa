import type { Metadata } from "next";
import { deployments } from "@/config/deployments";
import { AetherisInspector } from "@/components/aetheris-inspector";
import { DeployBanner } from "@/components/deploy-banner";
import { IntertwineSchematic } from "@/components/intertwine";
import { ProductCrosslinks } from "@/components/product-crosslinks";
import { SignAvatarButton } from "@/components/sign-avatar-provider";
import { aetherisLimitations, aetherisProblem, aetherisWhatItIs, getProduct } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "Aetheris",
  description:
    "Trust-minimized verification for flood data and climate payouts in East Africa.",
};

export default function AetherisPage() {
  const product = getProduct("aetheris");
  const deployment = deployments.aetheris;

  return (
    <>
      <header className="bg-ocean text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)]">
          <div>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-mist">Verification pipeline</p>
            <h1 className="mt-3 font-serif text-5xl leading-[1.05]">{product.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8">{product.identity}</p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-mist">{product.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a className="btn btn-light" href={deployment.deployUrl} target="_blank" rel="noopener noreferrer">
                Launch Product
              </a>
              <a className="btn btn-light" href={deployment.repoUrl} target="_blank" rel="noopener noreferrer">
                View Repo
              </a>
              <SignAvatarButton presetId="flood-alert" className="btn btn-light">
                Sign the alert
              </SignAvatarButton>
            </div>
          </div>
          <DeployBanner slug="aetheris" tone="ocean" />
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto max-w-6xl px-5 py-8">
            <h2 className="font-serif text-2xl">Why a second source exists</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {aetherisProblem.map((item) => (
                <li key={item} className="border border-white/20 px-4 py-3 text-sm leading-6">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <AetherisInspector />

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-14 lg:grid-cols-2">
        <article className="border border-line bg-card p-6">
          <h2 className="font-serif text-3xl">What it is</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {aetherisWhatItIs.map((item) => (
              <li key={item} className="border-t border-line pt-3 text-sm leading-6">
                {item}
              </li>
            ))}
          </ul>
        </article>
        <article className="border border-clay bg-card p-6">
          <h2 className="font-serif text-3xl">Honest limitations</h2>
          <ul className="mt-4 flex flex-col gap-4">
            {aetherisLimitations.map((item) => (
              <li key={item.title}>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm leading-6 text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <IntertwineSchematic emphasis="aetheris" />
      <ProductCrosslinks current="aetheris" />
    </>
  );
}
