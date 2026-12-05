import Link from "next/link";
import { intertwine, type ProductSlug } from "@/data/ecosystem";

export function IntertwineChapters() {
  return (
    <section id="intertwine" className="border-t border-line" aria-labelledby="intertwine-title">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <p className="kicker">How the systems meet</p>
        <h2 id="intertwine-title" className="mt-3 max-w-3xl font-serif text-4xl leading-tight">
          How ALMA, ELMA, and Aetheris intertwine
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          One loop, from preparation, through a check that can be challenged, to a warning people can
          actually receive. Prototype work and validated milestones stay labeled apart.
        </p>
        <ol className="mt-10 border-l border-forest">
          {intertwine.map((step) => (
            <li key={step.id} className="py-6 pl-6">
              <p className="font-mono text-xs tracking-[0.16em] text-forest-bright">
                {step.index} · {step.lead}
              </p>
              <h3 className="mt-2 font-serif text-2xl">{step.title}</h3>
              <p className="mt-2 max-w-3xl leading-7 text-ink">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function IntertwineSchematic({ emphasis }: { emphasis: ProductSlug }) {
  return (
    <section className="border-t border-line" aria-label="How this system sits in the loop">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-serif text-2xl">Where this sits in the loop</h2>
          <Link href="/#intertwine" className="text-sm text-forest">
            Read the full loop
          </Link>
        </div>
        <ol className="mt-6 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {intertwine.map((step) => {
            const role =
              step.id === "proof" ? "shared" : step.products.includes(emphasis) ? "primary" : "quiet";
            return (
              <li
                key={step.id}
                className={`p-4 ${role === "primary" ? "bg-forest text-paper" : "bg-card text-ink"} ${
                  role === "quiet" ? "opacity-70" : ""
                }`}
              >
                <p className={`font-mono text-[0.68rem] tracking-[0.14em] ${role === "primary" ? "text-mist" : "text-muted"}`}>
                  {step.index} · {role === "primary" ? "This system" : role === "shared" ? "Shared" : "Linked"}
                </p>
                <p className="mt-2 font-serif text-lg leading-snug">{step.title}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
