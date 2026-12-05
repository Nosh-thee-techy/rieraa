import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Binoculars,
  EqualNot,
  GraduationCap,
  HandHelping,
  Megaphone,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Mark } from "@/components/brand/marks";
import { ContactLinks } from "@/components/contact-links";
import { LaunchActions, ProofLinks } from "@/components/deploy-banner";
import { BleedImage, FigureCaption } from "@/components/figure";
import { IntertwineChapters } from "@/components/intertwine";
import { CountUp } from "@/components/motion";
import { PageTransition, TravelMark } from "@/components/page-transition";
import { SignAvatarButton } from "@/components/sign-avatar-provider";
import { contact } from "@/config/contact";
import { brand, productLines } from "@/data/brand";
import { imageCredits } from "@/data/credits";
import {
  aetherisStages,
  almaReadinessStages,
  elmaWards,
  getProduct,
  pillars,
  products,
  proofStrip,
  type Pillar,
  type ProductSlug,
} from "@/data/ecosystem";

const pillarIcons: Record<Pillar["id"], LucideIcon> = {
  educate: GraduationCap,
  empower: HandHelping,
  inform: Megaphone,
  act: Zap,
  proactive: Binoculars,
};

const i = (index: number) => ({ "--i": index }) as React.CSSProperties;

function ChapterText({ slug, index }: { slug: ProductSlug; index: string }) {
  const product = getProduct(slug);
  const dark = slug !== "elma";
  return (
    <div>
      <div className="flex items-center gap-5" data-reveal>
        <TravelMark slug={slug} size={64} tone={dark ? "bright" : "color"} />
        <p className="label">
          {index} · {productLines[slug].verb}
        </p>
      </div>
      <h3 className="h-display mt-6" data-reveal style={i(1)}>
        {product.name}
      </h3>
      <p className="lead mt-5 max-w-[34ch] font-serif italic text-accent-text" data-reveal style={i(2)}>
        {productLines[slug].line}
      </p>
      <p className="measure mt-5" data-reveal style={i(3)}>
        {product.identity}
      </p>
      <ul className="mt-8 max-w-xl" data-reveal style={i(4)}>
        {product.highlights.map((item) => (
          <li key={item} className="small flex gap-3 border-t border-rule py-3">
            <span className="mt-[0.55em] h-1.5 w-1.5 flex-none rounded-full bg-accent-text" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <p className="label mt-6" data-reveal style={i(5)}>
        Status: {product.maturityLabel}
      </p>
      <div className="mt-8 flex flex-col gap-6" data-reveal style={i(6)}>
        <Link href={`/${slug}`} className="link-arrow self-start text-lg">
          Read how {product.name} works
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <LaunchActions slug={slug} />
      </div>
    </div>
  );
}

export default function HomePage() {
  const firstWard = elmaWards[0];
  const [headline, ...otherProof] = proofStrip;

  return (
    <PageTransition>
      {/* Hero */}
      <section className="on-night relative isolate overflow-hidden" aria-labelledby="hero-title">
        <div className="drift absolute inset-y-0 right-0 -z-10 w-full lg:w-[60%]">
          <BleedImage credit={imageCredits.omoDelta} sizes="(min-width: 1024px) 60vw, 100vw" preload position="50% 62%" />
          <div className="scrim-left absolute inset-0 hidden lg:block" />
          <div className="scrim-bottom absolute inset-0 lg:hidden" />
        </div>

        <div className="shell flex min-h-[min(88svh,54rem)] flex-col justify-end pt-48 pb-12 lg:justify-center lg:pt-24 lg:pb-24">
          <p className="kicker rise" style={i(0)}>
            {brand.descriptor} · {brand.owner}
          </p>
          <h1 id="hero-title" className="h-display mt-6 max-w-[13ch] lg:max-w-none">
            {brand.tagline.map((line, index) => (
              <span key={line} className="rise block" style={i(index + 1)}>
                {line}
              </span>
            ))}
          </h1>
          <p className="lead rise mt-8 max-w-[46ch] text-fg-muted" style={i(4)}>
            ALMA, ELMA, and Aetheris share one mission: educate, empower, inform, act, and be proactive. Each
            system has its own job.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={i(5)}>
            <a className="btn" href="#systems">
              Meet the three systems
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <Link className="btn btn-ghost" href="/evidence">
              Read the evidence
            </Link>
            <SignAvatarButton presetId="flood-alert">Sign a flood alert</SignAvatarButton>
          </div>
        </div>

        <div className="border-t border-rule bg-night/70 backdrop-blur-sm">
          <div className="shell grid sm:grid-cols-3">
            {products.map((product, index) => (
              <Link
                key={product.slug}
                href={`/${product.slug}`}
                data-product={product.slug}
                className={`tile group flex items-center gap-4 py-5 sm:px-6 sm:first:pl-0 ${index > 0 ? "border-t border-rule sm:border-t-0 sm:border-l" : ""}`}
              >
                <Mark name={product.slug} tone="bright" size={36} />
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-xl leading-tight">{product.name}</span>
                  <span className="label mt-0.5 block" style={{ color: "var(--accent-bright)" }}>
                    {productLines[product.slug].verb}
                  </span>
                </span>
                <ArrowRight size={18} className="tile-arrow flex-none text-fg-muted" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
        <div className="shell py-3">
          <FigureCaption credit={imageCredits.omoDelta} className="mt-0" />
        </div>
      </section>

      {/* Brand statement and the five verbs */}
      <section className="pad" aria-labelledby="statement-title">
        <div className="shell grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="statement-title" className="kicker" data-reveal>
              What Rieraa is
            </h2>
            <div className="mt-8 hidden lg:block" data-reveal style={i(1)}>
              <Mark name="rieraa" size={132} />
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="m-0 font-serif text-[clamp(1.6rem,1.15rem+1.9vw,2.6rem)] leading-[1.2] tracking-[-0.01em]" data-reveal>
              {brand.statement}
            </p>
            <p className="lead mt-8 max-w-[52ch] text-fg-muted" data-reveal style={i(1)}>
              {brand.promise}
            </p>
          </div>
        </div>

        <div className="shell mt-[clamp(3.5rem,7vw,6rem)]">
          <p className="label" data-reveal>
            One mission, five verbs
          </p>
          <ol className="mt-5 border-t border-fg">
            {pillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.id];
              return (
                <li
                  key={pillar.id}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 gap-y-1 border-b border-rule py-5 md:grid-cols-[4rem_minmax(0,16rem)_minmax(0,1fr)_auto] md:gap-x-8 md:py-6"
                  data-reveal
                  style={i(index)}
                >
                  <span className="mono text-sm text-fg-muted">0{index + 1}</span>
                  <h3 className="font-serif text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] leading-none">{pillar.label}</h3>
                  <p className="col-start-2 max-w-[52ch] text-fg-muted md:col-start-3">{pillar.summary}</p>
                  <Icon size={26} strokeWidth={1.5} className="hidden self-center text-fg-muted md:block" aria-hidden="true" />
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Three systems, three chapters */}
      <div id="systems" role="region" aria-labelledby="systems-title">
        <h2 id="systems-title" className="sr-only">
          The three systems
        </h2>

        <section data-product="alma" className="on-night contour bg-alma-deep">
          <div className="shell pad grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ChapterText slug="alma" index="01" />
            </div>
            <div className="lg:col-span-5">
              <p className="label" data-reveal>
                Readiness, in three moves
              </p>
              <ol className="mt-4">
                {almaReadinessStages.map((stage, index) => (
                  <li key={stage.stage} className="border-t border-rule py-6" data-reveal style={i(index + 1)}>
                    <p className="flex items-baseline gap-4">
                      <span className="mono text-sm text-accent-text">0{index + 1}</span>
                      <span className="font-serif text-[clamp(2.5rem,1.8rem+3vw,4.25rem)] leading-none">{stage.stage}</span>
                    </p>
                    <p className="small mt-2 pl-10 text-fg-muted">{stage.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section data-product="elma" className="on-light ledger-paper">
          <div className="shell pad grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
            <div className="lg:order-2 lg:col-span-7">
              <ChapterText slug="elma" index="02" />
            </div>
            <div className="lg:order-1 lg:col-span-5">
              <p className="label" data-reveal>
                {firstWard.ward} · seeded demonstration record
              </p>
              <div className="mt-6" data-reveal style={i(1)}>
                <p className="label label-accent">Paper</p>
                <p className="mt-1 font-serif text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] leading-none">{firstWard.paper}</p>
              </div>
              <div className="my-5 flex items-center gap-4 text-danger" data-reveal="rule" style={i(2)}>
                <span className="h-px flex-1 bg-current" />
                <EqualNot size={32} aria-hidden="true" />
                <span className="sr-only">does not match</span>
                <span className="h-px flex-1 bg-current" />
              </div>
              <div data-reveal style={i(3)}>
                <p className="label" style={{ color: "var(--danger)" }}>
                  Field
                </p>
                <p className="mt-1 font-serif text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] leading-none text-danger">
                  {firstWard.field}
                </p>
              </div>
              <p className="small mt-6 max-w-[40ch] text-fg-muted" data-reveal style={i(4)}>
                {firstWard.note}
              </p>
            </div>
          </div>
        </section>

        <section data-product="aetheris" className="on-night radar-grid bg-aetheris-deep">
          <div className="shell pad grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ChapterText slug="aetheris" index="03" />
            </div>
            <div className="lg:col-span-5">
              <p className="label" data-reveal>
                A claim passes five stages
              </p>
              <ol className="mt-4">
                {aetherisStages.map((stage, index) => (
                  <li
                    key={stage.id}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline border-t border-rule py-4"
                    data-reveal
                    style={i(index + 1)}
                  >
                    <span className="mono text-sm text-accent-text">{stage.index}</span>
                    <span className="font-serif text-[clamp(1.5rem,1.25rem+1vw,2rem)] leading-tight">{stage.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </div>

      {/* Proof */}
      <section className="pad" aria-labelledby="proof-title">
        <div className="shell">
          <p className="kicker" data-reveal>
            Verifiable proof and milestones
          </p>
          <blockquote className="quote m-0 mt-6 max-w-[24ch]" data-reveal style={i(1)}>
            <p className="m-0" id="proof-title">
              {brand.proofLine}
            </p>
          </blockquote>

          <div className="mt-[clamp(3rem,6vw,5rem)] grid gap-x-16 gap-y-12 lg:grid-cols-12">
            <Link
              href={`/evidence#${headline.evidenceId}`}
              data-product="alma"
              className="tile group lg:col-span-6"
              data-reveal
            >
              <p className="label">
                {headline.index} · {headline.title}
              </p>
              <p className="numeral mt-4 text-accent-text">
                <CountUp value={4} />
                <span className="text-[0.32em] tracking-normal">th</span>
              </p>
              <p className="mt-4 font-serif text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] leading-tight">
                of <CountUp value={334} /> entries
              </p>
              <p className="link-arrow mt-5">
                See the record
                <ArrowRight size={16} aria-hidden="true" />
              </p>
            </Link>

            <ol className="lg:col-span-6">
              {otherProof.map((item, index) => (
                <li key={item.evidenceId} className="border-t border-rule" data-reveal style={i(index + 1)}>
                  <Link
                    href={`/evidence#${item.evidenceId}`}
                    className="tile group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-5"
                  >
                    <span className="mono text-sm text-fg-muted">{item.index}</span>
                    <span>
                      <span className="block font-serif text-[clamp(1.375rem,1.2rem+0.7vw,1.75rem)] leading-tight">
                        {item.title}
                      </span>
                      <span className="small mt-1 block text-fg-muted">{item.detail}</span>
                    </span>
                    <ArrowRight size={18} className="tile-arrow self-center text-fg-muted" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Sign language band */}
      <section className="on-night relative isolate overflow-hidden" aria-labelledby="sign-band-title">
        <div className="drift absolute inset-0 -z-10">
          <BleedImage credit={imageCredits.lodwar} sizes="100vw" position="50% 70%" />
          <div className="scrim-bottom absolute inset-0" />
        </div>
        <div className="shell flex min-h-[min(80svh,44rem)] flex-col justify-end pt-48 pb-10">
          <p className="kicker" data-reveal>
            Sign language avatars
          </p>
          <blockquote className="quote m-0 mt-6 max-w-[20ch]" data-reveal style={i(1)}>
            <p className="m-0" id="sign-band-title">
              {brand.signLanguage}
            </p>
          </blockquote>
          <p className="lead mt-6 max-w-[48ch] text-fg-muted" data-reveal style={i(2)}>
            Preset alerts and custom text can be previewed as sign gloss with plain-language captions, so Deaf and
            hard-of-hearing people are not limited to audio-only warnings.
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal style={i(3)}>
            <SignAvatarButton presetId="flood-alert" className="btn">
              Open the sign avatar
            </SignAvatarButton>
            <Link href="/accessibility" className="btn btn-ghost">
              Go to the studio
              <ArrowRight size={18} className="nudge" aria-hidden="true" />
            </Link>
          </div>
          <FigureCaption credit={imageCredits.lodwar} className="mt-12 border-t border-rule pt-3" />
        </div>
      </section>

      <IntertwineChapters />

      {/* Get in touch */}
      <section id="contact" className="on-night bg-night" aria-labelledby="contact-title">
        <div className="shell pad grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker" data-reveal>
              Get in touch
            </p>
            <h2 id="contact-title" className="h-section mt-6" data-reveal>
              Talk to {contact.name}
            </h2>
            <p className="lead mt-6 max-w-[38ch] text-fg-muted" data-reveal>
              ALMA, ELMA, and Aetheris are the work of {contact.name}. Write, call, or connect to ask about any of the
              three systems.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactLinks variant="rows" />
          </div>
        </div>
      </section>

      {/* Proof records per product, closing index */}
      <section className="on-light border-t border-line bg-paper-deep" aria-labelledby="index-title">
        <div className="shell pad-sm">
          <h2 id="index-title" className="label">
            Evidence behind each system
          </h2>
          <div className="mt-6 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {products.map((product, index) => (
              <div key={product.slug} data-product={product.slug} data-reveal style={i(index)}>
                <p className="flex items-center gap-3 font-serif text-2xl">
                  <Mark name={product.slug} size={28} />
                  {product.name}
                </p>
                <ProofLinks slug={product.slug} className="mt-4" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
