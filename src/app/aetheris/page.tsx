import type { Metadata } from "next";
import { CalendarX, Check, CloudLightning, CloudRain, FlaskConical, Lock, MapPinOff, Radio, Scale, Trees, TriangleAlert, type LucideIcon } from "lucide-react";
import { AetherisInspector } from "@/components/aetheris-inspector";
import { DeployBanner } from "@/components/deploy-banner";
import { PipelineDiagram } from "@/components/diagrams";
import { Figure } from "@/components/figure";
import { IntertwineSchematic } from "@/components/intertwine";
import { PageTransition, TravelMark } from "@/components/page-transition";
import { ProductCrosslinks } from "@/components/product-crosslinks";
import { SignAvatarButton } from "@/components/sign-avatar-provider";
import { productLines } from "@/data/brand";
import { imageCredits } from "@/data/credits";
import { aetherisLimitations, aetherisProblem, aetherisWhatItIs, getProduct } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "Aetheris",
  description:
    "Trust-minimized verification for flood data and climate payouts in East Africa.",
};

const problemIcons: LucideIcon[] = [Radio, CloudRain, Lock, Scale];
const limitationIcons: LucideIcon[] = [Trees, CalendarX, CloudLightning, FlaskConical, MapPinOff];

const i = (index: number) => ({ "--i": index }) as React.CSSProperties;

export default function AetherisPage() {
  const product = getProduct("aetheris");

  return (
    <PageTransition product="aetheris">
      {/* Hero: radar field */}
      <header className="on-night radar-grid bg-aetheris-deep" aria-labelledby="aetheris-title">
        <div className="shell grid gap-x-16 gap-y-12 pt-14 pb-16 lg:grid-cols-12 lg:pt-20 lg:pb-24">
          <div className="lg:col-span-6">
            <div className="rise flex items-center gap-5" style={i(0)}>
              <TravelMark slug="aetheris" size={72} tone="bright" />
              <p className="label">
                Verification pipeline
                <span className="block text-accent-text">{productLines.aetheris.fullName}</span>
              </p>
            </div>
            <h1 id="aetheris-title" className="h-display rise mt-8" style={i(1)}>
              {product.name}
            </h1>
            <p className="quote rise mt-6 max-w-[16ch] text-accent-text" style={i(2)}>
              {productLines.aetheris.line}
            </p>
            <p className="lead rise mt-8 max-w-[50ch]" style={i(3)}>
              {product.identity}
            </p>
            <p className="rise mt-4 max-w-[58ch] text-fg-muted" style={i(4)}>
              {product.summary}
            </p>
            <div className="rise mt-8" style={i(5)}>
              <SignAvatarButton presetId="flood-alert">Sign the alert</SignAvatarButton>
            </div>
          </div>
          <div className="rise lg:col-span-6" style={i(3)}>
            <Figure
              credit={imageCredits.beira}
              sizes="(min-width: 1024px) 46vw, 100vw"
              frameClassName="aspect-[16/10] rounded-[4px]"
              preload
            />
            <div className="mt-10">
              <DeployBanner slug="aetheris" />
            </div>
          </div>
        </div>
      </header>

      {/* Why a second source exists */}
      <section className="pad" aria-labelledby="aetheris-why">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker" data-reveal>
              The problem
            </p>
            <h2 id="aetheris-why" className="h-section mt-4" data-reveal style={i(1)}>
              Why a second source exists
            </h2>
          </div>
          <ol className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {aetherisProblem.map((item, index) => {
              const Icon = problemIcons[index] ?? TriangleAlert;
              return (
                <li key={item} className="border-t border-fg py-6" data-reveal style={i(index)}>
                  <div className="flex items-center justify-between">
                    <span className="mono text-sm text-accent-text">0{index + 1}</span>
                    <Icon size={24} strokeWidth={1.5} className="text-accent-text" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-serif text-[clamp(1.375rem,1.2rem+0.8vw,1.75rem)] leading-snug">{item}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* The claim path as a diagram, then what it is */}
      <section className="on-light border-y border-line bg-card" aria-labelledby="aetheris-path">
        <div className="shell pad">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="kicker" data-reveal>
                What it is
              </p>
              <h2 id="aetheris-path" className="h-section mt-4" data-reveal style={i(1)}>
                How a claim moves
              </h2>
              <ul className="mt-8">
                {aetherisWhatItIs.map((item, index) => (
                  <li key={item} className="flex gap-3 border-t border-rule py-4" data-reveal style={i(index + 2)}>
                    <Check size={20} className="mt-1 flex-none text-accent-text" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="self-center lg:col-span-8">
              <PipelineDiagram />
            </div>
          </div>
        </div>
      </section>

      <AetherisInspector />

      {/* Honest limitations */}
      <section className="hatch pad" aria-labelledby="aetheris-limits">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="kicker" style={{ "--accent-text": "var(--danger)" } as React.CSSProperties} data-reveal>
              Read before trusting
            </p>
            <h2 id="aetheris-limits" className="h-section mt-4" data-reveal style={i(1)}>
              Honest limitations
            </h2>
          </div>
          <ul className="lg:col-span-8">
            {aetherisLimitations.map((item, index) => {
              const Icon = limitationIcons[index] ?? TriangleAlert;
              return (
                <li
                  key={item.title}
                  className="grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-x-4 border-t border-fg bg-paper py-5 sm:grid-cols-[2.75rem_14rem_minmax(0,1fr)]"
                  data-reveal
                  style={i(index)}
                >
                  <Icon size={24} strokeWidth={1.5} className="mt-0.5 text-danger" aria-hidden="true" />
                  <h3 className="h-minor">{item.title}</h3>
                  <p className="col-start-2 m-0 text-fg-muted sm:col-start-3">{item.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <IntertwineSchematic emphasis="aetheris" />
      <ProductCrosslinks current="aetheris" />
    </PageTransition>
  );
}
