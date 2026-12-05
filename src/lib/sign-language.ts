export const urgencies = ["info", "advisory", "warning", "emergency"] as const;
export const locales = ["en", "sw"] as const;

export type Urgency = (typeof urgencies)[number];
export type Locale = (typeof locales)[number];

export type SignPreset = {
  id: string;
  title: string;
  text: string;
  urgency: Urgency;
  summary: string;
  gloss: { gloss: string; caption: string }[];
};

export type GlossToken = {
  id: string;
  gloss: string;
  caption: string;
  holdMs: number;
};

export type SignLanguageInput = {
  text: string;
  urgency: Urgency;
  locale: Locale;
};

export type SignLanguagePreview = {
  text: string;
  urgency: Urgency;
  locale: Locale;
  glossTokens: GlossToken[];
  alertSummary: string;
  certifiedInterpretation: false;
  playback: {
    tokenHoldMs: number;
    totalMs: number;
    loop: true;
    avatarSlot: "fallback-animated" | "external-media";
    externalMediaUrl: string | null;
    highContrast: {
      summary: string;
      background: string;
      foreground: string;
    };
    note: string;
  };
};

const HOLD_MS = 900;

const urgencyPrefix: Record<Urgency, string> = {
  info: "INFO",
  advisory: "ADVISORY",
  warning: "WARNING",
  emergency: "EMERGENCY",
};

export const signPresets: SignPreset[] = [
  {
    id: "flood-alert",
    title: "Flood Alert — Move to Higher Ground",
    text: "Flood Alert — Move to Higher Ground",
    urgency: "emergency",
    summary: "Flood alert. Move to higher ground.",
    gloss: [
      { gloss: "FLOOD", caption: "Flood" },
      { gloss: "ALERT", caption: "Alert" },
      { gloss: "MOVE", caption: "Move" },
      { gloss: "HIGHER", caption: "Higher" },
      { gloss: "GROUND", caption: "Ground" },
    ],
  },
  {
    id: "shelter-check",
    title: "Check Nearest Open Shelter",
    text: "Check Nearest Open Shelter",
    urgency: "warning",
    summary: "Check the nearest open shelter.",
    gloss: [
      { gloss: "CHECK", caption: "Check" },
      { gloss: "NEAREST", caption: "Nearest" },
      { gloss: "OPEN", caption: "Open" },
      { gloss: "SHELTER", caption: "Shelter" },
    ],
  },
  {
    id: "ward-update",
    title: "Ward Flood-Prep Budget & Relief Update",
    text: "Ward Flood-Prep Budget & Relief Update",
    urgency: "advisory",
    summary: "Ward flood-prep budget and relief update.",
    gloss: [
      { gloss: "WARD", caption: "Ward" },
      { gloss: "FLOOD-PREP", caption: "Flood-prep" },
      { gloss: "BUDGET", caption: "Budget" },
      { gloss: "RELIEF", caption: "Relief" },
      { gloss: "UPDATE", caption: "Update" },
    ],
  },
];

const stopWords = new Set([
  "a",
  "an",
  "the",
  "to",
  "of",
  "and",
  "for",
  "in",
  "on",
  "at",
  "with",
  "from",
  "by",
  "or",
  "is",
  "are",
  "be",
  "this",
  "that",
  "into",
  "over",
]);

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[—–-]/g, " ")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function collapse(value: string): string {
  const compact = value.replace(/\s+/g, " ").trim();
  if (compact.length <= 180) return compact;
  return `${compact.slice(0, 177)}...`;
}

function glossFromText(text: string): { gloss: string; caption: string }[] {
  const words = text
    .replace(/[—–]/g, " ")
    .split(/[^A-Za-z0-9+-]+/)
    .map((word) => word.trim())
    .filter((word) => word.length > 1 && !stopWords.has(word.toLowerCase()));

  const kept = words.slice(0, 8);
  if (kept.length === 0) {
    return [{ gloss: "NOTICE", caption: collapse(text) }];
  }

  return kept.map((word) => ({
    gloss: word.toUpperCase(),
    caption: word,
  }));
}

function optionalMediaUrl(): string | null {
  const value = process.env.NEXT_PUBLIC_SIGN_AVATAR_MEDIA_URL;
  if (!value || value.trim().length === 0) return null;
  return value.trim();
}

export function buildSignLanguagePreview(input: SignLanguageInput): SignLanguagePreview {
  const normalized = normalize(input.text);
  const preset = signPresets.find(
    (item) => normalize(item.text) === normalized || normalize(item.title) === normalized,
  );
  const gloss = preset?.gloss ?? glossFromText(input.text);
  const glossTokens: GlossToken[] = gloss.map((token, index) => ({
    id: `${index}-${token.gloss}`,
    gloss: token.gloss,
    caption: token.caption,
    holdMs: HOLD_MS,
  }));
  const sentence = preset?.summary ?? collapse(input.text);
  const alertSummary = `${urgencyPrefix[input.urgency]}: ${sentence}`;
  const media = optionalMediaUrl();
  const localeNote =
    input.locale === "sw"
      ? " Locale tag is sw. The caption stays in the submitted wording. This preview does not translate."
      : "";

  return {
    text: input.text.trim(),
    urgency: input.urgency,
    locale: input.locale,
    glossTokens,
    alertSummary,
    certifiedInterpretation: false,
    playback: {
      tokenHoldMs: HOLD_MS,
      totalMs: glossTokens.length * HOLD_MS,
      loop: true,
      avatarSlot: media ? "external-media" : "fallback-animated",
      externalMediaUrl: media,
      highContrast: {
        summary: alertSummary,
        background: input.urgency === "info" ? "#12352b" : "#1a2330",
        foreground: "#f4f0e7",
      },
      note: `Gloss preview for avatar timing. This is not a certified sign-language interpretation. Hold time is a steady baseline; the studio applies slow, steady, and fast playback locally.${localeNote}`,
    },
  };
}

export function parseSignLanguageBody(
  body: unknown,
): { ok: true; value: SignLanguageInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Body must be a JSON object with text, urgency, and locale." };
  }

  const record = body as Record<string, unknown>;
  const text = record.text;
  const urgency = record.urgency;
  const locale = record.locale;

  if (typeof text !== "string") {
    return { ok: false, error: "text must be a string." };
  }
  if (text.length > 500) {
    return { ok: false, error: "text must be 500 characters or fewer." };
  }
  if (text.trim().length === 0) {
    return { ok: false, error: "text is required." };
  }

  let resolvedUrgency: Urgency = "advisory";
  if (urgency !== undefined) {
    if (typeof urgency !== "string" || !urgencies.includes(urgency as Urgency)) {
      return { ok: false, error: "urgency must be info, advisory, warning, or emergency." };
    }
    resolvedUrgency = urgency as Urgency;
  }

  let resolvedLocale: Locale = "en";
  if (locale !== undefined) {
    if (typeof locale !== "string" || !locales.includes(locale as Locale)) {
      return { ok: false, error: "locale must be en or sw." };
    }
    resolvedLocale = locale as Locale;
  }

  return {
    ok: true,
    value: {
      text: text.trim(),
      urgency: resolvedUrgency,
      locale: resolvedLocale,
    },
  };
}
