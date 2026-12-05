import Link from "next/link";
import { deployments, deploymentStatusLabel } from "@/config/deployments";
import { IntertwineChapters } from "@/components/intertwine";
import { SignAvatarButton } from "@/components/sign-avatar-provider";
import { evidenceByIds, pillars, products, proofStrip } from "@/data/ecosystem";

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="kicker">Proof-backed hub</p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.05] text-ink sm:text-6xl">
              Early warning, civic accountability, and verification that can be checked.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              ALMA, ELMA, and Aetheris share one mission: educate, empower, inform, act, and be proactive.
              Each system has its own job. The proof trail stays visible, and prototype work is not dressed up
              as production.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn" href="/alma">
                ALMA
              </Link>
              <Link className="btn btn-secondary" href="/elma">
                ELMA
              </Link>
              <Link className="btn btn-secondary" href="/aetheris">
                Aetheris
              </Link>
              <SignAvatarButton presetId="flood-alert">Sign a flood alert</SignAvatarButton>
            </div>
          </div>
          <ol className="border border-line bg-card lg:col-span-5">
            {pillars.map((pillar, index) => (
              <li key={pillar.id} className="border-b border-line px-5 py-4 last:border-b-0">
                <p className="font-mono text-[0.68rem] tracking-[0.16em] text-muted">0{index + 1}</p>
                <h2 className="font-serif text-2xl">{pillar.label}</h2>
                <p className="mt-1 text-sm leading-6 text-muted">{pillar.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16" aria-labelledby="compare-title">
        <p className="kicker">Three systems</p>
        <h2 id="compare-title" className="mt-3 font-serif text-4xl">
          Compare, then launch
        </h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {products.map((product) => {
            const deployment = deployments[product.slug];
            const proof = evidenceByIds(product.proofIds);
            return (
              <article key={product.slug} className="flex flex-col border border-line bg-card">
                <div
                  className={`h-2 ${
                    product.slug === "alma" ? "bg-forest" : product.slug === "elma" ? "bg-ocean" : "bg-ink"
                  }`}
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{product.focus}</p>
                  <h3 className="mt-2 font-serif text-3xl">{product.name}</h3>
                  <p className="mt-3 text-sm leading-6">{product.identity}</p>
                  <p className="mt-4 text-sm text-forest-bright">{product.maturityLabel}</p>
                  <ul className="mt-4 flex flex-col gap-2 text-sm">
                    {product.highlights.map((item) => (
                      <li key={item} className="border-t border-line pt-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-col gap-1 text-xs text-muted">
                    {proof.map((item) => (
                      <Link key={item.id} href={`/evidence#${item.id}`}>
                        {item.title}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <a className="btn" href={deployment.deployUrl} target="_blank" rel="noopener noreferrer">
                      Launch Product
                    </a>
                    <a className="btn btn-secondary" href={deployment.repoUrl} target="_blank" rel="noopener noreferrer">
                      View Repo
                    </a>
                  </div>
                  <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted">
                    {deploymentStatusLabel(deployment.deployStatus, "deploy")}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-forest text-paper" aria-labelledby="proof-title">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 id="proof-title" className="font-serif text-3xl">
            Verifiable proof and milestones
          </h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {proofStrip.map((item) => (
              <li key={item.evidenceId}>
                <p className="font-mono text-xs tracking-[0.16em] text-mist">{item.index}</p>
                <h3 className="mt-2 font-serif text-xl leading-snug">
                  <Link href={`/evidence#${item.evidenceId}`} className="text-paper">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-mist">{item.detail}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <SignAvatarButton presetId="flood-alert" className="btn btn-light">
              Open the sign avatar
            </SignAvatarButton>
          </div>
        </div>
      </section>

      <IntertwineChapters />
    </>
  );
}
