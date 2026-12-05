"use client";

import { useState } from "react";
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

function flagClass(flag: DiscrepancyFlag): string {
  if (flag === "open") return "badge badge-open";
  if (flag === "reviewing") return "badge badge-reviewing";
  if (flag === "resolved") return "badge badge-resolved";
  return "badge badge-dismissed";
}

function alertClass(status: AlertStatus): string {
  if (status === "verified") return "badge badge-verified";
  if (status === "rumour") return "badge badge-rumour";
  return "badge badge-disputed";
}

function shelterClass(state: ShelterState): string {
  if (state === "open") return "badge badge-open-shelter";
  if (state === "near capacity") return "badge badge-near";
  if (state === "full") return "badge badge-full";
  return "badge badge-closed";
}

export function ElmaWorkspace() {
  const [moment, setMoment] = useState<"before" | "during">("before");

  return (
    <div className="elma-shell" data-moment={moment}>
      <div className="border-y border-line bg-card" role="tablist" aria-label="ELMA moment">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5 py-4">
          <button
            type="button"
            role="tab"
            id="tab-before"
            aria-selected={moment === "before"}
            aria-controls="panel-before"
            className={`px-4 py-2 text-sm ${moment === "before" ? "bg-forest text-paper" : "border border-line"}`}
            onClick={() => setMoment("before")}
          >
            Before floods
          </button>
          <button
            type="button"
            role="tab"
            id="tab-during"
            aria-selected={moment === "during"}
            aria-controls="panel-during"
            className={`px-4 py-2 text-sm ${moment === "during" ? "bg-ocean text-paper" : "border border-line"}`}
            onClick={() => setMoment("during")}
          >
            During floods
          </button>
          <p className="self-center text-sm text-muted">
            {moment === "before"
              ? "Primary workflow: accountability ledger"
              : "Primary workflow: field safety and feature-phone access"}
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 lg:grid-cols-2">
        <section
          id="panel-before"
          role="tabpanel"
          aria-labelledby="tab-before"
          className="moment-before border border-line bg-card p-4 sm:p-5"
        >
          <p className="kicker">Before rains</p>
          <h2 className="mt-2 font-serif text-3xl">Accountability ledger</h2>
          <p className="mt-3 text-sm leading-6 text-muted">{elmaPolicy}</p>
          <div className="mt-5 overflow-x-auto">
            <table className="data-table">
              <caption className="sr-only">Seeded ward paper versus field comparison</caption>
              <thead>
                <tr>
                  <th>Ward</th>
                  <th>Paper</th>
                  <th>Field</th>
                  <th>Budget</th>
                  <th>Disbursed</th>
                  <th>Flag</th>
                </tr>
              </thead>
              <tbody>
                {elmaWards.map((ward) => (
                  <tr key={ward.id}>
                    <td>
                      <p className="font-medium">{ward.ward}</p>
                      <p className="text-xs text-muted">{ward.contractor}</p>
                      <p className="mt-1 text-xs leading-5">{ward.note}</p>
                    </td>
                    <td>{ward.paper}</td>
                    <td>{ward.field}</td>
                    <td>{ward.allocation}</td>
                    <td>{ward.disbursed}</td>
                    <td>
                      <span className={flagClass(ward.flag)}>{ward.flag}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">
            Seeded demonstration records. Not institutional data.
          </p>
        </section>

        <section
          id="panel-during"
          role="tabpanel"
          aria-labelledby="tab-during"
          className="moment-during flex flex-col gap-5 border border-ocean bg-card p-4 sm:p-5"
        >
          <div>
            <p className="kicker">During rains</p>
            <h2 className="mt-2 font-serif text-3xl">Field safety and USSD</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              Reports cover flooding, people trapped, landslide, medical need, and infrastructure. Alerts
              stay marked verified, rumour, or disputed. Shelters are open, near capacity, full, or closed.
              Feature phones, Kabambe, use USSD *384*253#, structured SMS, and voice. Smartphones use the
              web app and PWA.
            </p>
          </div>
          <ul className="flex flex-col gap-2">
            {elmaReports.map((report) => (
              <li key={report.id} className="flex flex-wrap items-start justify-between gap-2 border-b border-line py-2">
                <div>
                  <p className="font-medium">{report.kind}</p>
                  <p className="text-sm text-muted">{report.detail}</p>
                </div>
                <span className={alertClass(report.status)}>{report.status}</span>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-2">
            {elmaShelters.map((shelter) => (
              <li key={shelter.id} className="border border-line p-3">
                <p className="text-sm">{shelter.name}</p>
                <span className={`mt-2 ${shelterClass(shelter.state)}`}>{shelter.state}</span>
              </li>
            ))}
          </ul>
          <div>
            <p className="mb-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">
              Feature-phone preview
            </p>
            <div className="phone" aria-label="USSD preview panel">
              <header>
                <span>Kabambe</span>
                <span>preview</span>
              </header>
              {elmaUssdLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">Access preview, not a captured live telco session.</p>
            <SignAvatarButton presetId="shelter-check" className="btn btn-ocean mt-4">
              Sign the shelter check
            </SignAvatarButton>
          </div>
        </section>
      </div>
    </div>
  );
}
