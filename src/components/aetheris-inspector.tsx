"use client";

import { useState } from "react";
import { aetherisStages, backtestMetrics } from "@/data/ecosystem";

export function AetherisInspector() {
  const [stageId, setStageId] = useState(aetherisStages[0].id);
  const stage = aetherisStages.find((item) => item.id === stageId) ?? aetherisStages[0];

  return (
    <div className="bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-mist">Claim inspector</p>
        <h2 className="mt-2 font-serif text-3xl">Five stages. Select one.</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-mist">
          Hashes below are demonstration labels, not chain commitments. The fixture is a sandbox.
        </p>
        <ol className="mt-8 grid gap-2 lg:grid-cols-5">
          {aetherisStages.map((item, index) => {
            const selected = item.id === stage.id;
            return (
              <li key={item.id} className="flex items-stretch gap-2">
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setStageId(item.id)}
                  className={`w-full border px-3 py-3 text-left ${
                    selected ? "border-mist bg-paper text-ink" : "border-white/20 text-paper"
                  }`}
                >
                  <span className="font-mono text-[0.68rem] tracking-[0.14em]">{item.index}</span>
                  <span className="mt-1 block font-serif text-lg leading-snug">{item.title}</span>
                </button>
                {index < aetherisStages.length - 1 ? (
                  <span className="hidden self-center text-mist lg:inline" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>

        <article className="mt-6 border border-white/20 p-5" aria-live="polite">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-mist">
            Stage {stage.index} inputs
          </p>
          <h3 className="mt-2 font-serif text-2xl">{stage.title}</h3>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-mist">{stage.summary}</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {stage.inputs.map((input) => (
              <div key={input.label} className="border-t border-white/15 pt-3">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist">{input.label}</dt>
                <dd className="mt-1 text-sm">{input.value}</dd>
              </div>
            ))}
            {stage.hashes.map((hash) => (
              <div key={hash.label} className="border-t border-white/15 pt-3">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist">{hash.label}</dt>
                <dd className="mt-1 font-mono text-xs break-all">{hash.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <p className="border border-white/15 p-3 text-sm leading-6">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist">Bond</span>
              <span className="mt-1 block">{stage.bond}</span>
            </p>
            <p className="border border-white/15 p-3 text-sm leading-6">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mist">Challenge</span>
              <span className="mt-1 block">{stage.dispute}</span>
            </p>
          </div>
        </article>

        <div className="mt-6 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {backtestMetrics.map((metric) => (
            <section key={metric.name} className="bg-ink p-4">
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-mist">{metric.name}</h3>
              <p className="mt-2 text-sm leading-6">{metric.detail}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
