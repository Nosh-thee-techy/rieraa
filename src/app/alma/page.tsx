import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardCheck, Eye, Megaphone, type LucideIcon } from "lucide-react";
import { DeployBanner } from "@/components/deploy-banner";
import { DualTriggerDiagram } from "@/components/diagrams";
import { Figure } from "@/components/figure";
import { IntertwineSchematic } from "@/components/intertwine";
import { CountUp } from "@/components/motion";
import { PageTransition, TravelMark } from "@/components/page-transition";
import { ProductCrosslinks } from "@/components/product-crosslinks";
import { SignLanguageStudio } from "@/components/sign-language-studio";
import { productLines } from "@/data/brand";
import { imageCredits } from "@/data/credits";
import { almaDualTrigger, almaMatrix, almaOrigin, almaReadinessStages, almaSignNote, getProduct } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "ALMA",
  description:
    "Dual-trigger flood early warning and proactive climate resilience for the Omo-Turkana basin.",
};

const stageIcons: Record<string, LucideIcon> = {
  Watch: Eye,
  Prepare: ClipboardCheck,
  Guide: Megaphone,
};

const i = (index: number) => ({ "--i": index }) as React.CSSProperties;

export default function AlmaPage() {
  const product = getProduct("alma");
  const [origin, caveat] = almaOrigin;

  return (
    <PageTransition product="alma">
      {/* Hero: command field with the basin from orbit */}
      <section className="on-night contour bg-alma-deep" aria-labelledby="alma-title">
        <div className="shell grid gap-x-16 gap-y-12 pt-14 pb-16 lg:grid-cols-12 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-7">
            <div className="rise flex items-center gap-5" style={i(0)}>
              <TravelMark slug="alma" size={72} tone="bright" />
              <p className="label">
                Early warning command
                <span className="block text-accent-text">{productLines.alma.fullName}</span>
              </p>
            </div>
            <h1 id="alma-title" className="h-display rise mt-8" style={i(1)}>
              {product.name}
            </h1>
            <p className="quote rise mt-6 max-w-[18ch] text-accent-text" style={i(2)}>
              {productLines.alma.line}
            </p>
            <p className="lead rise mt-8 max-w-[50ch]" style={i(3)}>
              {product.summary}
            </p>
            <div className="rise mt-10 max-w-xl" style={i(4)}>
              <DeployBanner slug="alma" />
            </div>
          </div>
          <div className="rise lg:col-span-5" style={i(3)}>
            <Figure
              credit={imageCredits.turkana}
              sizes="(min-width: 1024px) 38vw, 100vw"
              frameClassName="aspect-[4/5] rounded-[4px]"
              preload
            />
          </div>
        </div>
      </section>

      {/* Milestones as large numerals */}
      <section className="pad" aria-labelledby="alma-milestones">
        <div className="shell">
          <p className="kicker" data-reveal>
            Origin and regional validation
          </p>
          <h2 id="alma-milestones" className="sr-only">
            Recorded milestones
          </h2>
          <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-12">
            <Link href="/evidence#igad-hackathon-2026" className="tile group lg:col-span-7" data-reveal>
              <p className="numeral text-accent-text">
                <CountUp value={4} />
                <span className="text-[0.32em] tracking-normal">th</span>
              </p>
              <p className="mt-5 font-serif text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] leading-tight">
                of <CountUp value={334} /> entries
              </p>
              <p className="label mt-3">IGAD Hackathon 2026</p>
              <p className="link-arrow mt-5">
                See the record
                <ArrowRight size={16} aria-hidden="true" />
              </p>
            </Link>
            <div className="lg:col-span-5">
              <Link href="/evidence#ghacof74-kigali" className="tile group block border-t border-fg pt-6" data-reveal style={i(1)}>
                <p className="label">GHACOF74</p>
                <p className="mt-3 font-serif text-[clamp(2.5rem,1.8rem+3vw,4.25rem)] leading-[0.95]">Kigali, in person</p>
                <p className="link-arrow mt-5">
                  See the record
                  <ArrowRight size={16} aria-hidden="true" />
                </p>
              </Link>
              <p className="mt-10" data-reveal style={i(2)}>
                {origin}
              </p>
              <p className="small mt-4 border-l-2 border-accent pl-4 text-fg-muted" data-reveal style={i(3)}>
                {caveat}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Readiness board and matrix */}
      <section className="on-light border-y border-line bg-card" aria-labelledby="alma-readiness">
        <div className="shell pad">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="kicker" data-reveal>
                Readiness board
              </p>
              <h2 id="alma-readiness" className="h-section mt-4" data-reveal style={i(1)}>
                Early warning and proactive readiness
              </h2>
            </div>
          </div>

          <ol className="mt-12 grid lg:grid-cols-3">
            {almaReadinessStages.map((stage, index) => {
              const Icon = stageIcons[stage.stage] ?? Eye;
              return (
                <li
                  key={stage.stage}
                  className={`relative border-t-2 border-accent py-7 lg:pr-10 ${index > 0 ? "lg:pl-10" : ""}`}
                  data-reveal
                  style={i(index)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="mono text-sm text-accent-text">0{index + 1}</span>
                    <Icon size={26} strokeWidth={1.5} className="text-accent-text" aria-hidden="true" />
                  </div>
                  <p className="mt-6 font-serif text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none">{stage.stage}</p>
                  <p className="mt-3 max-w-[30ch] text-fg-muted">{stage.detail}</p>
                  {index < almaReadinessStages.length - 1 ? (
                    <ArrowRight
                      size={22}
                      className="absolute top-[-0.75rem] right-0 hidden bg-card text-accent-text lg:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>

          {/* Below 640px each row stacks; the explicit roles keep it a table for assistive tech. */}
          <div className="mt-12" data-reveal>
            <table className="data-table data-table-stack" role="table">
              <caption className="label pb-4 text-left">Trigger conditions and readiness move</caption>
              <thead role="rowgroup">
                <tr role="row">
                  <th scope="col" role="columnheader">
                    Trigger
                  </th>
                  <th scope="col" role="columnheader">
                    What is watched
                  </th>
                  <th scope="col" role="columnheader">
                    Readiness move
                  </th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                {almaMatrix.map((row) => (
                  <tr key={row.trigger} role="row">
                    <th scope="row" role="rowheader" className="font-semibold">
                      {row.trigger}
                    </th>
                    <td role="cell" className="text-fg-muted">
                      {row.watches}
                    </td>
                    <td role="cell">{row.readiness}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Dual-trigger logic */}
      <section className="on-night bg-night" aria-labelledby="alma-logic">
        <div className="shell pad">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="kicker" data-reveal>
                How it decides
              </p>
              <h2 id="alma-logic" className="h-section mt-4" data-reveal style={i(1)}>
                Dual-trigger logic
              </h2>
              <ol className="mt-8">
                {almaDualTrigger.map((step, index) => (
                  <li
                    key={step}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-t border-rule py-4"
                    data-reveal
                    style={i(index + 2)}
                  >
                    <span className="mono pt-1 text-sm text-accent-text">0{index + 1}</span>
                    <p className="m-0">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="self-center lg:col-span-8">
              <DualTriggerDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Alert preview */}
      <section className="pad" aria-labelledby="alma-sign">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker" data-reveal>
              Alert preview
            </p>
            <h2 id="alma-sign" className="h-section mt-4" data-reveal style={i(1)}>
              The same warning, signed
            </h2>
            <p className="lead mt-6 text-fg-muted" data-reveal style={i(2)}>
              {almaSignNote}
            </p>
            <Link href="/accessibility" className="link-arrow mt-6" data-reveal style={i(3)}>
              Open the studio
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="on-light lg:col-span-7" data-reveal>
            <SignLanguageStudio mode="compact" initialPresetId="flood-alert" />
          </div>
        </div>
      </section>

      <IntertwineSchematic emphasis="alma" />
      <ProductCrosslinks current="alma" />
    </PageTransition>
  );
}
