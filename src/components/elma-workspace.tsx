"use client";

import { startTransition, useRef, useState, ViewTransition } from "react";
import {
  Ban,
  CircleCheck,
  CircleHelp,
  ClipboardList,
  Construction,
  DoorClosed,
  DoorOpen,
  Equal,
  EqualNot,
  Flag,
  HardHat,
  HeartPulse,
  Mountain,
  Search,
  Siren,
  TriangleAlert,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";
import {
  elmaPolicy,
  elmaReports,
  elmaShelters,
  elmaUssdLines,
  elmaWards,
  type AlertStatus,
  type DiscrepancyFlag,
  type ShelterState,
} from "@/data/ecosystem";
import { SignAvatarButton } from "@/components/sign-avatar-provider";

type Moment = "before" | "during";
type Tone = "danger" | "warn" | "ok" | "quiet";

const moments: Moment[] = ["before", "during"];

const flagStyle: Record<DiscrepancyFlag, { tone: Tone; icon: LucideIcon }> = {
  open: { tone: "danger", icon: Flag },
  reviewing: { tone: "warn", icon: Search },
  resolved: { tone: "ok", icon: CircleCheck },
  dismissed: { tone: "quiet", icon: Ban },
};

const alertStyle: Record<AlertStatus, { tone: Tone; icon: LucideIcon }> = {
  verified: { tone: "ok", icon: CircleCheck },
  rumour: { tone: "warn", icon: CircleHelp },
  disputed: { tone: "danger", icon: TriangleAlert },
};

const shelterStyle: Record<ShelterState, { tone: Tone; icon: LucideIcon }> = {
  open: { tone: "ok", icon: DoorOpen },
  "near capacity": { tone: "warn", icon: Users },
  full: { tone: "danger", icon: Ban },
  closed: { tone: "quiet", icon: DoorClosed },
};

const reportIcons: Record<string, LucideIcon> = {
  Flooding: Waves,
  Trapped: Users,
  Landslide: Mountain,
  Medical: HeartPulse,
  Infrastructure: Construction,
};

function StatusBadge({ tone, icon: Icon, children }: { tone: Tone; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <span className="badge" data-tone={tone}>
      <Icon size={12} aria-hidden="true" />
      {children}
    </span>
  );
}

function BeforePanel() {
  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="label label-accent">Before rains</p>
        <h3 className="h-sub mt-3">Accountability ledger</h3>
        <p className="small muted mt-4">{elmaPolicy}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Flag states">
          {(Object.keys(flagStyle) as DiscrepancyFlag[]).map((flag) => (
            <li key={flag}>
              <StatusBadge tone={flagStyle[flag].tone} icon={flagStyle[flag].icon}>
                {flag}
              </StatusBadge>
            </li>
          ))}
        </ul>
        <p className="label mt-8 border-t border-rule pt-4">Seeded demonstration records. Not institutional data.</p>
      </div>

      <div className="lg:col-span-8">
        <h4 className="sr-only">Seeded ward paper versus field comparison</h4>
        {elmaWards.map((ward) => {
          const style = flagStyle[ward.flag];
          const mismatch = ward.flag === "open" || ward.flag === "reviewing";
          const Compare = mismatch ? EqualNot : Equal;
          return (
            <article key={ward.id} className="ward-row md:grid-cols-[11rem_minmax(0,1fr)]">
              <div>
                <h5 className="h-minor">{ward.ward}</h5>
                <p className="fine muted mt-1 flex items-center gap-1.5">
                  <HardHat size={14} className="flex-none" aria-hidden="true" />
                  {ward.contractor}
                </p>
                <p className="mt-3">
                  <StatusBadge tone={style.tone} icon={style.icon}>
                    <span className="sr-only">Flag: </span>
                    {ward.flag}
                  </StatusBadge>
                </p>
              </div>
              <div>
                <div className="compare">
                  <div>
                    <p className="label">Paper</p>
                    <p className="mt-1 font-semibold">{ward.paper}</p>
                  </div>
                  <span className="vs">
                    <Compare size={20} aria-hidden="true" />
                    <span className="sr-only">{mismatch ? "does not match" : "is consistent with"}</span>
                  </span>
                  <div data-match={mismatch ? "false" : ward.flag === "resolved" ? "true" : undefined}>
                    <p className="label">Field</p>
                    <p className="mt-1 font-semibold">{ward.field}</p>
                  </div>
                </div>
                <dl className="fine mt-3 flex flex-wrap gap-x-6 gap-y-1">
                  <div className="flex gap-2">
                    <dt className="muted">Budget</dt>
                    <dd className="m-0">{ward.allocation}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="muted">Disbursed</dt>
                    <dd className="m-0">{ward.disbursed}</dd>
                  </div>
                </dl>
                <p className="small mt-2">{ward.note}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function DuringPanel() {
  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="label label-accent">During rains</p>
        <h3 className="h-sub mt-3">Field safety and USSD</h3>
        <p className="small muted measure mt-4">
          Reports cover flooding, people trapped, landslide, medical need, and infrastructure. Alerts stay marked
          verified, rumour, or disputed. Shelters are open, near capacity, full, or closed. Feature phones, Kabambe,
          use USSD *384*253#, structured SMS, and voice. Smartphones use the web app and PWA.
        </p>

        <h4 className="label mt-10">Emergency reports</h4>
        <ul className="mt-3">
          {elmaReports.map((report) => {
            const Icon = reportIcons[report.kind] ?? TriangleAlert;
            const style = alertStyle[report.status];
            return (
              <li key={report.id} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2 border-t border-rule py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-rule text-accent-text">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold">{report.kind}</p>
                  <p className="small muted">{report.detail}</p>
                </div>
                <span className="col-start-2 sm:col-start-3">
                  <StatusBadge tone={style.tone} icon={style.icon}>
                    {report.status}
                  </StatusBadge>
                </span>
              </li>
            );
          })}
        </ul>

        <h4 className="label mt-10">Shelter status</h4>
        <ul className="mt-3 grid gap-px overflow-hidden rounded-[4px] bg-rule sm:grid-cols-2">
          {elmaShelters.map((shelter) => {
            const style = shelterStyle[shelter.state];
            return (
              <li key={shelter.id} className="flex items-center justify-between gap-3 bg-night-2 px-4 py-4">
                <span className="font-semibold">{shelter.name}</span>
                <StatusBadge tone={style.tone} icon={style.icon}>
                  {shelter.state}
                </StatusBadge>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="lg:col-span-5">
        <p className="label">Feature-phone preview</p>
        <div className="mt-5 flex justify-center lg:justify-start">
          <div className="phone" role="group" aria-label="USSD preview panel">
            <div className="phone-screen">
              <div className="status">
                <span>Kabambe</span>
                <span>preview</span>
              </div>
              {elmaUssdLines.map((line, index) => (
                <p key={line}>
                  {line}
                  {index === elmaUssdLines.length - 1 ? <span className="phone-cursor" aria-hidden="true" /> : null}
                </p>
              ))}
            </div>
            <div className="phone-keys" aria-hidden="true">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((key) => (
                <span key={key}>{key}</span>
              ))}
            </div>
          </div>
        </div>
        <p className="fine muted mt-5">
          Access preview, not a captured live telco session. The handset is a drawing, not a product photograph.
        </p>
        <SignAvatarButton presetId="shelter-check" className="btn btn-accent mt-6">
          Sign the shelter check
        </SignAvatarButton>
      </div>
    </div>
  );
}

export function ElmaWorkspace() {
  const [moment, setMoment] = useState<Moment>("before");
  const tabs = useRef<Record<Moment, HTMLButtonElement | null>>({ before: null, during: null });
  const during = moment === "during";

  function select(next: Moment, focus = false) {
    // A transition, so the panel swap and the light-to-dark change animate together.
    startTransition(() => setMoment(next));
    if (focus) tabs.current[next]?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const index = moments.indexOf(moment);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      select(moments[(index + 1) % moments.length], true);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      select(moments[(index - 1 + moments.length) % moments.length], true);
    } else if (event.key === "Home") {
      event.preventDefault();
      select(moments[0], true);
    } else if (event.key === "End") {
      event.preventDefault();
      select(moments[moments.length - 1], true);
    }
  }

  return (
    <section
      className={`elma-shell ${during ? "on-night" : "on-light ledger-paper"}`}
      data-moment={moment}
      aria-labelledby="elma-workspace-title"
    >
      <div className="shell pad">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <p className="kicker">One shared data model</p>
            <h2 id="elma-workspace-title" className="h-section mt-4">
              Two moments
            </h2>
          </div>
          <div>
            <div
              className="seg"
              role="tablist"
              aria-label="ELMA moment"
              onKeyDown={onKeyDown}
              style={
                {
                  "--seg-count": 2,
                  "--seg-index": during ? 1 : 0,
                  "--seg-thumb": during ? "var(--elma-bright)" : "var(--elma)",
                  "--seg-on": during ? "var(--night)" : "#fff",
                } as React.CSSProperties
              }
            >
              <span className="seg-thumb" aria-hidden="true" />
              <button
                ref={(node) => {
                  tabs.current.before = node;
                }}
                type="button"
                role="tab"
                id="tab-before"
                aria-selected={!during}
                aria-controls={during ? undefined : "panel-before"}
                tabIndex={during ? -1 : 0}
                onClick={() => select("before")}
              >
                <ClipboardList size={18} aria-hidden="true" />
                Before floods
              </button>
              <button
                ref={(node) => {
                  tabs.current.during = node;
                }}
                type="button"
                role="tab"
                id="tab-during"
                aria-selected={during}
                aria-controls={during ? "panel-during" : undefined}
                tabIndex={during ? 0 : -1}
                onClick={() => select("during")}
              >
                <Siren size={18} aria-hidden="true" />
                During floods
              </button>
            </div>
            <p className="label mt-3">
              {during ? "Primary workflow: field safety and feature-phone access" : "Primary workflow: accountability ledger"}
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-fg pt-10">
          <ViewTransition key={moment} enter="swap" exit="swap" default="none">
            <div role="tabpanel" id={`panel-${moment}`} aria-labelledby={`tab-${moment}`}>
              {during ? <DuringPanel /> : <BeforePanel />}
            </div>
          </ViewTransition>
        </div>
      </div>
    </section>
  );
}
