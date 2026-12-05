import type { Metadata } from "next";
import { Globe, Info, MessageSquareText, Mic, Smartphone, type LucideIcon } from "lucide-react";
import { DeployBanner } from "@/components/deploy-banner";
import { ElmaWorkspace } from "@/components/elma-workspace";
import { Figure } from "@/components/figure";
import { IntertwineSchematic } from "@/components/intertwine";
import { PageTransition, TravelMark } from "@/components/page-transition";
import { ProductCrosslinks } from "@/components/product-crosslinks";
import { productLines } from "@/data/brand";
import { imageCredits } from "@/data/credits";
import { elmaHonestNote, getProduct } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "ELMA",
  description: "Civic transparency before floods and community emergency safety during floods.",
};

const channels: { label: string; detail: string; icon: LucideIcon }[] = [
  { label: "USSD", detail: "*384*253#", icon: Smartphone },
  { label: "SMS", detail: "Structured update", icon: MessageSquareText },
  { label: "Voice", detail: "Spoken status", icon: Mic },
  { label: "Web and PWA", detail: "Smartphones", icon: Globe },
];

const i = (index: number) => ({ "--i": index }) as React.CSSProperties;

export default function ElmaPage() {
  const product = getProduct("elma");

  return (
    <PageTransition product="elma">
      {/* Hero: a civic record, on paper */}
      <header className="on-light bg-elma-wash" aria-labelledby="elma-title">
        <div className="shell grid gap-x-16 gap-y-12 pt-14 pb-16 lg:grid-cols-12 lg:pt-20 lg:pb-20">
          <div className="lg:col-span-6">
            <div className="rise flex items-center gap-5" style={i(0)}>
              <TravelMark slug="elma" size={72} />
              <p className="label">
                Civic ledger · two moments
                <span className="block text-accent-text">{productLines.elma.fullName}</span>
              </p>
            </div>
            <h1 id="elma-title" className="h-display rise mt-8" style={i(1)}>
              {product.name}
            </h1>
            <p className="quote rise mt-6 max-w-[20ch] text-accent-text" style={i(2)}>
              {productLines.elma.line}
            </p>
            <p className="lead rise mt-8 max-w-[50ch]" style={i(3)}>
              {product.identity}
            </p>
            <p className="rise mt-4 max-w-[58ch] text-fg-muted" style={i(4)}>
              {product.summary}
            </p>
          </div>
          <div className="rise lg:col-span-6" style={i(3)}>
            <Figure
              credit={imageCredits.tana}
              sizes="(min-width: 1024px) 46vw, 100vw"
              frameClassName="aspect-[3/2] rounded-[4px]"
              preload
            />
            <div className="mt-10">
              <DeployBanner slug="elma" />
            </div>
          </div>
        </div>

        <div className="border-t border-elma/30">
          <ul className="shell grid grid-cols-2 lg:grid-cols-4" aria-label="Access channels">
            {channels.map((channel, index) => (
              <li
                key={channel.label}
                className={`flex items-center gap-3 py-5 lg:px-6 lg:first:pl-0 ${index % 2 === 1 ? "pl-4" : ""} ${index > 0 ? "lg:border-l lg:border-elma/30" : ""}`}
                data-reveal
                style={i(index)}
              >
                <channel.icon size={22} strokeWidth={1.5} className="flex-none text-accent-text" aria-hidden="true" />
                <span>
                  <span className="block font-semibold">{channel.label}</span>
                  <span className="mono block text-[0.8125rem] text-fg-muted">{channel.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="on-night hatch">
        <p className="shell flex items-start gap-3 py-5">
          <Info size={20} className="mt-1 flex-none text-sun" aria-hidden="true" />
          <span>
            <span className="font-semibold">Honest scope. </span>
            {elmaHonestNote}
          </span>
        </p>
      </div>

      <ElmaWorkspace />
      <IntertwineSchematic emphasis="elma" />
      <ProductCrosslinks current="elma" />
    </PageTransition>
  );
}
