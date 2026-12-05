import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Mark } from "@/components/brand/marks";
import { LoopDiagram } from "@/components/diagrams";
import { intertwine, type ProductSlug } from "@/data/ecosystem";

export function IntertwineChapters() {
  return (
    <section id="intertwine" className="pad" aria-labelledby="intertwine-title">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="kicker" data-reveal>
                How the systems meet
              </p>
              <h2 id="intertwine-title" className="h-section mt-5" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
                How ALMA, ELMA, and Aetheris intertwine
              </h2>
              <p className="muted measure mt-5" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
                One loop, from preparation, through a check that can be challenged, to a warning people can
                actually receive. Prototype work and validated milestones stay labeled apart.
              </p>
              <div className="mx-auto mt-10 max-w-sm lg:mx-0">
                <LoopDiagram />
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {intertwine.map((step, index) => (
              <li
                key={step.id}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 border-t border-rule py-8 sm:gap-x-10"
                data-reveal
                style={{ "--i": index % 2 } as React.CSSProperties}
              >
                <p className="numeral-md text-fg-muted" aria-hidden="true">
                  {step.index}
                </p>
                <div>
                  <p className="label flex flex-wrap items-center gap-2">
                    <span className="flex items-center gap-1" aria-hidden="true">
                      {step.products.map((slug) => (
                        <Mark key={slug} name={slug} size={20} />
                      ))}
                    </span>
                    {step.lead}
                  </p>
                  <h3 className="h-sub mt-3">{step.title}</h3>
                  <p className="measure mt-3">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function IntertwineSchematic({ emphasis }: { emphasis: ProductSlug }) {
  return (
    <section className="on-light pad bg-paper" aria-labelledby="loop-title">
      <div className="shell grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
        <div className="mx-auto w-full max-w-xs lg:col-span-4">
          <LoopDiagram emphasis={emphasis} />
        </div>
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="loop-title" className="h-sub" data-reveal>
              Where this sits in the loop
            </h2>
            <Link href="/#intertwine" className="link-arrow">
              Read the full loop
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ol className="mt-6">
            {intertwine.map((step, index) => {
              const role = step.id === "proof" ? "shared" : step.products.includes(emphasis) ? "primary" : "quiet";
              return (
                <li
                  key={step.id}
                  className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-4 border-t border-rule py-4 sm:grid-cols-[3rem_minmax(0,1fr)_auto]"
                  data-reveal
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <span className={`mono text-sm font-medium ${role === "quiet" ? "text-fg-muted" : "text-accent-text"}`}>
                    {step.index}
                  </span>
                  <span className={`font-serif text-xl leading-snug ${role === "quiet" ? "text-fg-muted" : ""}`}>
                    {step.title}
                  </span>
                  <span className="col-start-2 mt-1 sm:col-start-3 sm:mt-0">
                    <span className="badge" data-tone={role === "primary" ? "accent" : "quiet"}>
                      {role === "primary" ? "This system" : role === "shared" ? "Shared" : "Linked"}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
