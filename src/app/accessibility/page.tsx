import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Captions, Contrast, Hand, Pause } from "lucide-react";
import { PageTransition, TravelMark } from "@/components/page-transition";
import { SignLanguageStudio } from "@/components/sign-language-studio";
import { brand } from "@/data/brand";
import type { ProductSlug } from "@/data/ecosystem";

export const metadata: Metadata = {
  title: "Sign language",
  description:
    "Sign language avatar studio for flood alerts, shelter checks, and ward relief updates.",
};

const connections: { slug: ProductSlug; name: string; detail: string }[] = [
  {
    slug: "alma",
    name: "ALMA",
    detail: "Early-warning guidance can be previewed as gloss and captions, not only as sound.",
  },
  {
    slug: "elma",
    name: "ELMA",
    detail: "Shelter checks and ward flood-prep updates sit next to USSD, SMS, voice, and the web.",
  },
  {
    slug: "aetheris",
    name: "Aetheris",
    detail: "A verified alert is only useful if people who do not hear it can still receive it.",
  },
];

const parts = [
  { icon: Hand, label: "Sign gloss", detail: "The advisory as a sequence of gloss tokens." },
  { icon: Captions, label: "Plain-language caption", detail: "The caption for each token, in the submitted wording." },
  { icon: Contrast, label: "High-contrast summary", detail: "The urgency and the message in one line." },
  { icon: Pause, label: "Pause, step, and speed", detail: "Stop the loop, move one gloss at a time, or slow it down." },
];

const i = (index: number) => ({ "--i": index }) as React.CSSProperties;

export default function AccessibilityPage() {
  return (
    <PageTransition>
      <header className="on-night" aria-labelledby="studio-title">
        <div className="shell grid gap-x-16 gap-y-10 pt-14 pb-16 lg:grid-cols-12 lg:pt-20 lg:pb-20">
          <div className="lg:col-span-7">
            <p className="kicker rise" style={i(0)}>
              Accessibility studio
            </p>
            <h1 id="studio-title" className="h-page rise mt-6 max-w-[14ch]" style={i(1)}>
              Sign language for the moments that cannot wait
            </h1>
            <p className="quote rise mt-8 max-w-[22ch] text-accent-text" style={{ ...i(2), fontSize: "clamp(1.375rem, 1.1rem + 1.3vw, 2rem)" }}>
              {brand.signLanguage}
            </p>
          </div>
          <div className="self-end lg:col-span-5">
            <p className="rise text-fg-muted" style={i(3)}>
              Choose a preset or type an advisory. The studio shows sign gloss, a plain-language caption, and a
              high-contrast summary. The figure is a fallback animator. Put a video, WebGL scene, or avatar SDK in
              the slot marked for media when you have one. This preview is not a certified interpretation.
            </p>
          </div>
        </div>
      </header>

      <section className="pad" aria-label="Sign language studio">
        <div className="shell">
          <SignLanguageStudio mode="full" initialPresetId="flood-alert" />
        </div>
      </section>

      <section className="on-light border-y border-line bg-card" aria-labelledby="parts-title">
        <div className="shell pad-sm">
          <h2 id="parts-title" className="label">
            What the studio shows
          </h2>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {parts.map((part, index) => (
              <li key={part.label} className="border-t border-fg py-5" data-reveal style={i(index)}>
                <part.icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <p className="h-minor mt-4">{part.label}</p>
                <p className="small mt-1 text-fg-muted">{part.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="lands-title">
        <div className="shell pt-[var(--section)] pb-10">
          <p className="kicker" data-reveal>
            One warning, three systems
          </p>
          <h2 id="lands-title" className="h-section mt-4" data-reveal style={i(1)}>
            Where the same warning lands
          </h2>
        </div>
        <div className="grid border-y border-line md:grid-cols-3">
          {connections.map((item, index) => (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              data-product={item.slug}
              className={`tile tile-fill px-[var(--gutter)] py-10 ${index > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""}`}
            >
              <div className="flex items-start justify-between gap-6">
                <TravelMark slug={item.slug} size={52} className="tile-mark" />
                <ArrowUpRight size={24} className="tile-arrow flex-none" aria-hidden="true" />
              </div>
              <p className="h-sub mt-8">{item.name}</p>
              <p className="mt-3 max-w-[36ch]" style={{ color: "var(--fg-muted)" }}>
                {item.detail}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
