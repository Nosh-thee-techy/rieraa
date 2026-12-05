"use client";

import { startTransition, useState, ViewTransition } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  CircleDashed,
  CircleX,
  CloudRain,
  HandCoins,
  Hash,
  Lock,
  Radar,
  Satellite,
  Scale,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { aetherisStages, backtestMetrics } from "@/data/ecosystem";

const stageIcons: Record<string, LucideIcon> = {
  freeze: Lock,
  radar: Satellite,
  corroborate: CloudRain,
  challenge: Scale,
  release: HandCoins,
};

const metricIcons: Record<string, LucideIcon> = {
  Agreement: CircleCheck,
  Disagreement: CircleX,
  "Radar gate": Radar,
  "Unscored here": CircleDashed,
};

export function AetherisInspector() {
  const [stageId, setStageId] = useState(aetherisStages[0].id);
  const current = Math.max(
    0,
    aetherisStages.findIndex((item) => item.id === stageId),
  );
  const stage = aetherisStages[current];

  // A transition, so the detail panel crossfades instead of snapping.
  const go = (index: number) => {
    const next = aetherisStages[index];
    if (next) startTransition(() => setStageId(next.id));
  };

  return (
    <section className="on-night radar-grid" aria-labelledby="inspector-title">
      <div className="shell pad">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="kicker" data-reveal>
              Claim inspector
            </p>
            <h2 id="inspector-title" className="h-section mt-4" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              Five stages. Select one.
            </h2>
          </div>
          <p className="small muted self-end lg:col-span-5" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            Hashes below are demonstration labels, not chain commitments. The fixture is a sandbox.
          </p>
        </div>

        <ol className="rail mt-12" aria-label="Verification stages">
          {aetherisStages.map((item, index) => {
            const Icon = stageIcons[item.id] ?? CircleDashed;
            const state = index < current ? "done" : index === current ? "current" : "todo";
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className="rail-step"
                  data-state={state}
                  aria-current={state === "current" ? "step" : undefined}
                  onClick={() => go(index)}
                >
                  <span className="rail-node">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="rail-text">
                    <span className="label">Stage {item.index}</span>
                    <span className="rail-title mt-1">{item.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 border-t border-fg pt-10 lg:mt-14" aria-live="polite">
          <ViewTransition key={stage.id} enter="swap" exit="swap" default="none">
            <article className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="numeral text-accent-text" aria-hidden="true">
                  {stage.index}
                </p>
                <h3 className="h-sub mt-6">
                  <span className="sr-only">Stage {stage.index}: </span>
                  {stage.title}
                </h3>
                <p className="muted mt-4">{stage.summary}</p>
                <div className="mt-8 flex gap-2">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Previous stage"
                    disabled={current === 0}
                    onClick={() => go(current - 1)}
                  >
                    <ArrowLeft size={20} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Next stage"
                    disabled={current === aetherisStages.length - 1}
                    onClick={() => go(current + 1)}
                  >
                    <ArrowRight size={20} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="label">Stage {stage.index} inputs</p>
                <dl className="mt-3">
                  {stage.inputs.map((input) => (
                    <div key={input.label} className="grid gap-x-6 gap-y-1 border-t border-rule py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)]">
                      <dt className="label pt-1">{input.label}</dt>
                      <dd className="m-0">{input.value}</dd>
                    </div>
                  ))}
                  {stage.hashes.map((hash) => (
                    <div key={hash.label} className="grid gap-x-6 gap-y-1 border-t border-rule py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)]">
                      <dt className="label pt-1">{hash.label}</dt>
                      <dd className="m-0 flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="mono flex items-start gap-2 text-[0.8125rem] break-all text-accent-text">
                          <Hash size={14} className="mt-0.5 flex-none" aria-hidden="true" />
                          {hash.value}
                        </span>
                        <span className="badge" data-tone="warn">
                          Demo label
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 grid gap-px overflow-hidden rounded-[4px] bg-rule md:grid-cols-2">
                  <div className="bg-night-2 p-5">
                    <p className="label flex items-center gap-2">
                      <Wallet size={14} aria-hidden="true" />
                      Bond
                    </p>
                    <p className="small mt-2">{stage.bond}</p>
                  </div>
                  <div className="bg-night-2 p-5">
                    <p className="label flex items-center gap-2">
                      <Scale size={14} aria-hidden="true" />
                      Challenge
                    </p>
                    <p className="small mt-2">{stage.dispute}</p>
                  </div>
                </div>
              </div>
            </article>
          </ViewTransition>
        </div>

        <div className="mt-16 lg:mt-24">
          <p className="label" data-reveal>
            What a backtest would measure
          </p>
          <div className="mt-4 grid border-t border-rule sm:grid-cols-2 lg:grid-cols-4">
            {backtestMetrics.map((metric, index) => {
              const Icon = metricIcons[metric.name] ?? CircleDashed;
              return (
                <section
                  key={metric.name}
                  className="border-b border-rule py-6 sm:pr-8 lg:border-b-0"
                  data-reveal
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <Icon size={24} className="text-accent-text" aria-hidden="true" />
                  <h3 className="h-minor mt-4">{metric.name}</h3>
                  <p className="small muted mt-2">{metric.detail}</p>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
