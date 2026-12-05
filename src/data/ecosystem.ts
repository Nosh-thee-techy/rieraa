export const productSlugs = ["alma", "elma", "aetheris"] as const;
export type ProductSlug = (typeof productSlugs)[number];

export const evidenceCategories = [
  "hackathon",
  "forum",
  "architecture",
  "backtest",
  "demo",
  "accessibility",
] as const;
export type EvidenceCategory = (typeof evidenceCategories)[number];

export const evidenceProducts = ["alma", "elma", "aetheris", "ecosystem"] as const;
export type EvidenceProduct = (typeof evidenceProducts)[number];

export const claimBoundaries = ["validated-milestone", "prototype", "methodology"] as const;
export type ClaimBoundary = (typeof claimBoundaries)[number];

export type EvidenceItem = {
  id: string;
  title: string;
  product: EvidenceProduct;
  category: EvidenceCategory;
  dateLabel: string;
  summary: string;
  sourceNote: string;
  claimBoundary: ClaimBoundary;
};

export type Pillar = {
  id: "educate" | "empower" | "inform" | "act" | "proactive";
  label: string;
  summary: string;
};

export type ProductProfile = {
  slug: ProductSlug;
  name: string;
  identity: string;
  focus: string;
  maturityLabel: string;
  summary: string;
  highlights: string[];
  proofIds: string[];
};

export type IntertwineStep = {
  id: "before" | "verify" | "last-mile" | "proof";
  index: string;
  title: string;
  lead: string;
  body: string;
  products: ProductSlug[];
};

export const pillars: Pillar[] = [
  {
    id: "educate",
    label: "Educate",
    summary: "Explain flood-prep records, warning triggers, and what a verification rule does, in plain language.",
  },
  {
    id: "empower",
    label: "Empower",
    summary: "Give residents a way to flag a paper-versus-field mismatch and follow emergency status.",
  },
  {
    id: "inform",
    label: "Inform",
    summary: "Show readiness, shelter, and alert states, with rumour and verified called out separately.",
  },
  {
    id: "act",
    label: "Act",
    summary: "Move from a signal to guidance, a shelter check, or an emergency report.",
  },
  {
    id: "proactive",
    label: "Proactive",
    summary: "Track preparation and moisture or flood signals before conditions escalate.",
  },
];

export const products: ProductProfile[] = [
  {
    slug: "alma",
    name: "ALMA",
    identity:
      "Dual-trigger flood early warning and proactive climate resilience for the Omo-Turkana basin.",
    focus: "Basin early warning and proactive readiness",
    maturityLabel: "IGAD Hackathon 2026 placement and GHACOF74 evaluation",
    summary:
      "ALMA translates climate signals and early-warning triggers into timely, actionable guidance so communities, responders, and partners can prepare before conditions escalate.",
    highlights: [
      "4th of 334 at IGAD Hackathon 2026",
      "Evaluated in person at GHACOF74 in Kigali",
      "Moisture and flood signals for proactive readiness",
    ],
    proofIds: ["igad-hackathon-2026", "ghacof74-kigali", "alma-dual-trigger"],
  },
  {
    slug: "elma",
    name: "ELMA",
    identity: "Civic transparency and community emergency safety on one shared data model.",
    focus: "Before-flood accountability and during-flood safety",
    maturityLabel: "Working demo on seeded data",
    summary:
      "Before floods, ELMA tracks ward allocations, contractors, fund releases, and paper status against the field. During floods, it carries emergency reports, shelter status, and alerts over web, PWA, SMS, voice, and USSD *384*253#.",
    highlights: [
      "Paper status versus field-verified status",
      "Discrepancy flags: open, reviewing, resolved, dismissed",
      "USSD *384*253#, SMS, voice, and web",
    ],
    proofIds: ["elma-dual-moment", "elma-ussd-access"],
  },
  {
    slug: "aetheris",
    name: "Aetheris",
    identity: "Trust-minimized verification for flood data and climate payouts in East Africa.",
    focus: "Multi-source flood verification and challengeable release",
    maturityLabel: "Verification design and testnet sandbox",
    summary:
      "A claim is accepted only when independent evidence agrees, can be challenged in a window, and funds release only after finalization, at most once per claim.",
    highlights: [
      "Rules frozen and hashed before the season",
      "Sentinel-1 radar required to open a claim",
      "Challenge window, then one testnet release",
    ],
    proofIds: ["sentinel-rainfall-architecture", "aetheris-backtest-framework", "aetheris-testnet-escrow"],
  },
];

export const evidence: EvidenceItem[] = [
  {
    id: "igad-hackathon-2026",
    title: "IGAD Hackathon 2026 — 4th of 334 entries",
    product: "alma",
    category: "hackathon",
    dateLabel: "2026",
    summary: "ALMA placed 4th of 334 entries at IGAD Hackathon 2026.",
    sourceNote:
      "Recorded milestone for this hub. Add the public results URL on this record when you have it. No results link is attached yet.",
    claimBoundary: "validated-milestone",
  },
  {
    id: "ghacof74-kigali",
    title: "GHACOF74 in-person evaluation, Kigali",
    product: "alma",
    category: "forum",
    dateLabel: "GHACOF74",
    summary: "ALMA was evaluated in person at GHACOF74 in Kigali.",
    sourceNote:
      "Recorded forum evaluation. Add the session or report URL on this record when you have it. No report link is attached yet.",
    claimBoundary: "validated-milestone",
  },
  {
    id: "alma-dual-trigger",
    title: "ALMA dual-trigger early-warning path",
    product: "alma",
    category: "architecture",
    dateLabel: "Design record",
    summary:
      "Environmental, moisture, and flood signals become early-warning triggers and then proactive guidance for communities, responders, and partners in the Omo-Turkana basin.",
    sourceNote:
      "Architecture description of the system. The hackathon placement and GHACOF74 evaluation are separate milestone records. This item is not an operational deployment claim.",
    claimBoundary: "methodology",
  },
  {
    id: "sentinel-rainfall-architecture",
    title: "Sentinel-1 radar and rainfall verification architecture",
    product: "aetheris",
    category: "architecture",
    dateLabel: "Design record",
    summary:
      "Sentinel-1 maps surface water by zone, excluding permanent water. A second source, such as IMERG or CHIRPS rainfall or another labeled signal, must corroborate it under a rule frozen before the season. The check also reinforces ALMA decision confidence.",
    sourceNote:
      "Architecture of the verification layer. It describes the rule, not a published accuracy score.",
    claimBoundary: "methodology",
  },
  {
    id: "aetheris-backtest-framework",
    title: "Agreement and disagreement backtest framework",
    product: "aetheris",
    category: "backtest",
    dateLabel: "Methodology",
    summary:
      "The backtest compares radar and the second source: agreement when both support the event, disagreement when they conflict. A claim does not open without the radar gate.",
    sourceNote:
      "This hub explains the measures. It does not publish a scored audit or a percentage result.",
    claimBoundary: "methodology",
  },
  {
    id: "aetheris-testnet-escrow",
    title: "Testnet escrow release, once per claim",
    product: "aetheris",
    category: "architecture",
    dateLabel: "Sandbox fixture",
    summary:
      "After finalization, a testnet escrow can release funds to pre-committed beneficiaries once per claim. The boundary is sandbox and testnet.",
    sourceNote:
      "Not a production payout rail. Hashes shown in the inspector are demonstration labels, not chain commitments.",
    claimBoundary: "prototype",
  },
  {
    id: "elma-dual-moment",
    title: "ELMA pre-flood transparency and during-flood response",
    product: "elma",
    category: "demo",
    dateLabel: "Working demo",
    summary:
      "One shared model covers ward budgets, contractors, fund releases, paper-versus-field status, and citizen discrepancy flags before the rains, then emergency reports, shelter status, and alerts during floods.",
    sourceNote:
      "The working demo uses seeded data and prototype stages. It is not live institutional data and it is not production-hardened.",
    claimBoundary: "prototype",
  },
  {
    id: "elma-ussd-access",
    title: "Feature-phone access: USSD *384*253#, SMS, and voice",
    product: "elma",
    category: "demo",
    dateLabel: "Working demo",
    summary:
      "ELMA reaches low-bandwidth feature phones through USSD *384*253#, structured SMS, and voice, alongside the smartphone web app and PWA.",
    sourceNote:
      "The dial string is the specified access path. The on-site phone panel is a preview, not a captured live telco session.",
    claimBoundary: "prototype",
  },
  {
    id: "sign-language-avatars",
    title: "Sign language avatars for emergency and climate advisories",
    product: "ecosystem",
    category: "accessibility",
    dateLabel: "In this hub",
    summary:
      "Preset alerts and custom text can be previewed as sign gloss with plain-language captions and a fallback avatar, so Deaf and hard-of-hearing people are not limited to audio-only warnings.",
    sourceNote:
      "The animator ships in this hub and works without an external avatar API. It is a timing preview, not a certified interpretation. A video, WebGL, or avatar SDK can replace the fallback in the media slot.",
    claimBoundary: "prototype",
  },
  {
    id: "shared-proof-boundary",
    title: "Pilot, prototype, and validated milestone labels",
    product: "ecosystem",
    category: "architecture",
    dateLabel: "In this hub",
    summary:
      "Hackathon placement and the GHACOF74 evaluation are recorded as validated milestones. Seeded demos, the testnet escrow, and the sign-language preview are labeled prototype or methodology.",
    sourceNote: "Use the claim boundary on each record. Do not treat a prototype screen as production operations.",
    claimBoundary: "methodology",
  },
];

export const proofStrip: { evidenceId: string; index: string; title: string; detail: string }[] = [
  {
    evidenceId: "igad-hackathon-2026",
    index: "01",
    title: "IGAD Hackathon 2026",
    detail: "4th of 334 entries",
  },
  {
    evidenceId: "ghacof74-kigali",
    index: "02",
    title: "GHACOF74, Kigali",
    detail: "In-person evaluation",
  },
  {
    evidenceId: "sentinel-rainfall-architecture",
    index: "03",
    title: "Sentinel-1 and rainfall",
    detail: "Verification architecture",
  },
  {
    evidenceId: "elma-dual-moment",
    index: "04",
    title: "ELMA before and during floods",
    detail: "USSD *384*253# / SMS / web",
  },
  {
    evidenceId: "sign-language-avatars",
    index: "05",
    title: "Sign language avatars",
    detail: "Emergency and climate access",
  },
];

export const intertwine: IntertwineStep[] = [
  {
    id: "before",
    index: "01",
    title: "Proactive and before the storm",
    lead: "ELMA + ALMA",
    body: "County flood-prep budgets, drainage and mitigation, and shelters are tracked before the rains. ALMA monitors moisture and flood signals so readiness can start before conditions escalate.",
    products: ["elma", "alma"],
  },
  {
    id: "verify",
    index: "02",
    title: "Verification and trust during an event",
    lead: "Aetheris + ALMA",
    body: "Sentinel-1 radar and corroborating signals are checked under rules frozen ahead of time, with a challenge window, so claims and payouts are not decided by one opaque operator. That check reinforces ALMA decision confidence.",
    products: ["aetheris", "alma"],
  },
  {
    id: "last-mile",
    index: "03",
    title: "Last-mile action and inclusion",
    lead: "ELMA + sign language avatars",
    body: "Verified alerts, shelter status, and emergency actions move through the web, a PWA, SMS, and feature-phone USSD *384*253#. Sign language avatars carry the same moments for Deaf users.",
    products: ["elma"],
  },
  {
    id: "proof",
    index: "04",
    title: "Shared proof and auditability",
    lead: "All three, one ledger",
    body: "Milestones, the hackathon and GHACOF evaluation, backtests, and field discrepancies link to verifiable evidence. Pilot and prototype work stays distinct from validated milestones.",
    products: ["alma", "elma", "aetheris"],
  },
];

export const categoryLabels: Record<EvidenceCategory, string> = {
  hackathon: "Hackathon",
  forum: "Forum",
  architecture: "Architecture",
  backtest: "Backtest",
  demo: "Demo",
  accessibility: "Accessibility",
};

export const boundaryLabels: Record<ClaimBoundary, string> = {
  "validated-milestone": "Validated milestone",
  prototype: "Prototype",
  methodology: "Methodology",
};

export const productLabels: Record<EvidenceProduct, string> = {
  alma: "ALMA",
  elma: "ELMA",
  aetheris: "Aetheris",
  ecosystem: "Ecosystem",
};

export function getProduct(slug: ProductSlug): ProductProfile {
  const product = products.find((item) => item.slug === slug);
  if (!product) {
    throw new Error(`Missing product: ${slug}`);
  }
  return product;
}

export function evidenceByIds(ids: string[]): EvidenceItem[] {
  return ids.flatMap((id) => {
    const item = evidence.find((record) => record.id === id);
    return item ? [item] : [];
  });
}

export const almaMatrix: { trigger: string; watches: string; readiness: string }[] = [
  {
    trigger: "Environmental signal",
    watches: "Basin conditions that can escalate",
    readiness: "Inform partners before the situation worsens",
  },
  {
    trigger: "Moisture signal",
    watches: "Land and moisture state",
    readiness: "Shift communities and institutions into proactive readiness",
  },
  {
    trigger: "Flood signal",
    watches: "Flood early-warning trigger",
    readiness: "Issue timely, actionable guidance",
  },
];

export const almaReadinessStages = [
  { stage: "Watch", detail: "Signals stay under observation." },
  { stage: "Prepare", detail: "Readiness starts before conditions escalate." },
  { stage: "Guide", detail: "Communities, responders, and partners receive a clear next step." },
];

export const almaOrigin = [
  "ALMA is the basin early-warning and proactive climate action system in this suite. Its place is the Omo-Turkana basin.",
  "It placed 4th of 334 entries at IGAD Hackathon 2026 and was evaluated in person at GHACOF74 in Kigali. Those are recorded milestones. They are not a claim that ALMA is an operational warning service across the basin.",
];

export const almaDualTrigger = [
  "Detect environmental, moisture, and flood signals.",
  "Turn those signals into early-warning triggers.",
  "Translate the triggers into timely, actionable guidance for communities, responders, and partners.",
  "Support proactive readiness before conditions escalate.",
];

export const almaSignNote =
  "Emergency and climate warnings can be previewed as sign gloss with plain-language captions, so Deaf and hard-of-hearing people are not left with audio-only alerts.";

export type DiscrepancyFlag = "open" | "reviewing" | "resolved" | "dismissed";
export type AlertStatus = "verified" | "rumour" | "disputed";
export type ShelterState = "open" | "near capacity" | "full" | "closed";

export type WardSeed = {
  id: string;
  ward: string;
  contractor: string;
  paper: string;
  field: string;
  allocation: string;
  disbursed: string;
  flag: DiscrepancyFlag;
  note: string;
};

export const elmaWards: WardSeed[] = [
  {
    id: "ward-01",
    ward: "Seed Ward 01",
    contractor: "Seed Contractor A",
    paper: "Marked complete",
    field: "Absent",
    allocation: "Budget line present",
    disbursed: "Released",
    flag: "open",
    note: "Paper says complete. The field check does not find the work.",
  },
  {
    id: "ward-02",
    ward: "Seed Ward 02",
    contractor: "Seed Contractor B",
    paper: "Marked complete",
    field: "Incomplete",
    allocation: "Budget line present",
    disbursed: "Partial",
    flag: "reviewing",
    note: "Part of the drainage work is on the ground. The paper overstates it.",
  },
  {
    id: "ward-03",
    ward: "Seed Ward 03",
    contractor: "Seed Contractor C",
    paper: "In progress",
    field: "Verified on site",
    allocation: "Budget line present",
    disbursed: "Released",
    flag: "resolved",
    note: "Field check matches the recorded progress.",
  },
  {
    id: "ward-04",
    ward: "Seed Ward 04",
    contractor: "Unassigned in the seed",
    paper: "Not started",
    field: "Absent",
    allocation: "Budget line present",
    disbursed: "Not released",
    flag: "dismissed",
    note: "A flag was closed in the seed. The line has not been released.",
  },
];

export const elmaPolicy =
  "A ward flood-prep record should show the allocation, who was contracted, what has been released, and whether the field matches the paper. If the paper says the work is complete and the field check does not, that gap is a discrepancy, not a closed project. Flags move through open, reviewing, resolved, and dismissed.";

export const elmaHonestNote =
  "The current working demo uses seeded data and prototype stages. It is not yet live institutional data feeds or production hardening.";

export const elmaReports: { id: string; kind: string; status: AlertStatus; detail: string }[] = [
  { id: "rep-flood", kind: "Flooding", status: "verified", detail: "Water reported over the seed access road." },
  { id: "rep-trapped", kind: "Trapped", status: "verified", detail: "People reported unable to leave a seed structure." },
  { id: "rep-slide", kind: "Landslide", status: "rumour", detail: "A slope report is unverified in the seed." },
  { id: "rep-medical", kind: "Medical", status: "disputed", detail: "A medical need is contested in the seed." },
  { id: "rep-infra", kind: "Infrastructure", status: "rumour", detail: "A crossing is reported damaged and not yet verified." },
];

export const elmaShelters: { id: string; name: string; state: ShelterState }[] = [
  { id: "sh-01", name: "Seed Shelter 01", state: "open" },
  { id: "sh-02", name: "Seed Shelter 02", state: "near capacity" },
  { id: "sh-03", name: "Seed Shelter 03", state: "full" },
  { id: "sh-04", name: "Seed Shelter 04", state: "closed" },
];

export const elmaUssdLines = [
  "ELMA",
  "*384*253#",
  "1  Prep status",
  "2  Shelter status",
  "3  Report emergency",
  "SMS  structured update",
  "Voice  spoken status",
];

export const aetherisProblem = [
  "Ground stations are thin.",
  "Satellite rainfall can overestimate light rain or miss a heavy downpour.",
  "Station data can be gated.",
  "Index insurance and flood decisions carry basis risk when the index and the ground diverge.",
];

export const aetherisWhatItIs = [
  "Independent evidence has to agree before a claim is accepted.",
  "Anyone can challenge the claim inside a window, before finalization.",
  "Funds release only after finalization, at most once per claim, to pre-committed beneficiaries.",
  "The release shown here is a testnet escrow, not a production payout rail.",
];

export const aetherisLimitations = [
  {
    title: "Radar blind spots",
    detail: "Vegetation can hide surface water from Sentinel-1.",
  },
  {
    title: "Weeks with no pass",
    detail: "If the satellite does not pass, that week has no radar gate.",
  },
  {
    title: "Overlapping storms",
    detail: "Signals from overlapping storms can be hard to separate by zone and week.",
  },
  {
    title: "Sandbox and testnet",
    detail: "Escrow finalization in this hub is a sandbox. It is not a live payout system.",
  },
  {
    title: "Not ground truth",
    detail: "Agreement between sources is not a survey of the ground and not a certified loss assessment.",
  },
];

export type AetherisStage = {
  id: string;
  index: string;
  title: string;
  summary: string;
  inputs: { label: string; value: string }[];
  hashes: { label: string; value: string }[];
  bond: string;
  dispute: string;
};

export const aetherisStages: AetherisStage[] = [
  {
    id: "freeze",
    index: "01",
    title: "Freeze the rule",
    summary:
      "Zones, event weeks, thresholds, and rainfall rules are defined before the season and hashed into the claim, so the rule is not tuned after the event.",
    inputs: [
      { label: "Zones", value: "Defined before the season (sandbox fixture)" },
      { label: "Event weeks", value: "Defined before the season (sandbox fixture)" },
      { label: "Thresholds", value: "Written into the frozen rule (sandbox fixture)" },
      { label: "Rainfall rules", value: "Written into the frozen rule (sandbox fixture)" },
    ],
    hashes: [{ label: "Rule hash", value: "sha256:demo-rule-not-a-commitment" }],
    bond: "No bond at this step. The point is to fix the rule before anyone sees the outcome.",
    dispute: "Later challenges are judged against this frozen rule, not against a rule rewritten after the storm.",
  },
  {
    id: "radar",
    index: "02",
    title: "Radar signs",
    summary:
      "Sentinel-1 maps actual surface water for each zone and ignores permanent water bodies. Radar is required to open a claim.",
    inputs: [
      { label: "Sensor", value: "Sentinel-1 surface-water mapping" },
      { label: "Permanent water", value: "Excluded from the flood signature" },
      { label: "Gate", value: "No radar signature, no claim" },
    ],
    hashes: [{ label: "Radar evidence hash", value: "sha256:demo-radar-not-a-commitment" }],
    bond: "The radar evidence carries its own key in the sandbox fixture.",
    dispute: "A challenge can say the mapped water is permanent water or a blind spot, not a flood.",
  },
  {
    id: "corroborate",
    index: "03",
    title: "Second source corroborates",
    summary:
      "An independent source, IMERG or CHIRPS rainfall or another labeled secondary signal, must agree. It brings its own key, bond, and evidence hash.",
    inputs: [
      { label: "Second source", value: "IMERG, CHIRPS, or a labeled secondary signal" },
      { label: "Independence", value: "Own key, separate from the radar evidence" },
    ],
    hashes: [{ label: "Second-source hash", value: "sha256:demo-second-source-not-a-commitment" }],
    bond: "The second source posts its own bond in the sandbox fixture.",
    dispute: "If radar and the second source disagree, the claim is not accepted on one feed.",
  },
  {
    id: "challenge",
    index: "04",
    title: "Challenge window",
    summary:
      "Anyone can stake a challenge before finalization. A resolver or committee adjudicates, or the expiry rule applies. After finalization, new challenges stop.",
    inputs: [
      { label: "Window", value: "Open in this sandbox fixture, until finalization" },
      { label: "Who may challenge", value: "Anyone who stakes a challenge" },
      { label: "Resolution", value: "Resolver, committee, or expiry" },
    ],
    hashes: [{ label: "Challenge record", value: "sha256:demo-challenge-not-a-commitment" }],
    bond: "A challenge requires a stake. This fixture does not show a token amount.",
    dispute: "The window is the dispute. Once the claim is finalized, the window is closed.",
  },
  {
    id: "release",
    index: "05",
    title: "Release",
    summary:
      "Once finalized, a testnet escrow releases funds to pre-committed beneficiaries once per claim. This is a sandbox boundary, not a production payment.",
    inputs: [
      { label: "Contract", value: "Testnet escrow / payout" },
      { label: "Beneficiaries", value: "Pre-committed in the fixture" },
      { label: "Times", value: "At most once per claim" },
    ],
    hashes: [{ label: "Release record", value: "sha256:demo-release-not-a-commitment" }],
    bond: "Release follows finalization. It does not skip the challenge window.",
    dispute: "There is no second payout for the same claim in this design.",
  },
];

export const backtestMetrics: { name: string; detail: string }[] = [
  {
    name: "Agreement",
    detail: "Radar and the second source both support the event.",
  },
  {
    name: "Disagreement",
    detail: "The sources conflict. The claim is not accepted from one operator or one feed.",
  },
  {
    name: "Radar gate",
    detail: "Without a Sentinel-1 surface-water signature outside permanent water, a claim does not open.",
  },
  {
    name: "Unscored here",
    detail: "This inspector explains the measures. It does not publish a backtest percentage.",
  },
];
