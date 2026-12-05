"use client";

import { useEffect, useState } from "react";
import {
  buildSignLanguagePreview,
  locales,
  signPresets,
  urgencies,
  type Locale,
  type SignLanguagePreview,
  type Urgency,
} from "@/lib/sign-language";

type Speed = "slow" | "steady" | "fast";

const speedMultiplier: Record<Speed, number> = {
  slow: 1.55,
  steady: 1,
  fast: 0.62,
};

function FallbackFigure({ beat, token }: { beat: number; token: string }) {
  return (
    <div className="avatar-stage" data-beat={beat % 4}>
      <svg className="avatar-figure" viewBox="0 0 200 230" aria-hidden="true">
        <circle cx="100" cy="42" r="22" fill="none" stroke="#f4f0e7" strokeWidth="3" />
        <path d="M100 66 V128" fill="none" stroke="#f4f0e7" strokeWidth="3" />
        <path d="M100 128 L72 188" fill="none" stroke="#f4f0e7" strokeWidth="3" />
        <path d="M100 128 L128 188" fill="none" stroke="#f4f0e7" strokeWidth="3" />
        <path className="avatar-arm arm-l" d="M100 90 L58 118" fill="none" stroke="#d5e4dc" strokeWidth="3" />
        <path className="avatar-arm arm-r" d="M100 90 L146 112" fill="none" stroke="#d5e4dc" strokeWidth="3" />
      </svg>
      <p className="px-4 pb-4 text-center font-mono text-sm tracking-[0.14em]">{token || "READY"}</p>
    </div>
  );
}

export function SignLanguageStudio({
  mode,
  initialPresetId = "flood-alert",
}: {
  mode: "full" | "compact" | "drawer";
  initialPresetId?: string;
}) {
  const starting = signPresets.find((preset) => preset.id === initialPresetId) ?? signPresets[0];
  const [text, setText] = useState(starting.text);
  const [draft, setDraft] = useState("");
  const [urgency, setUrgency] = useState<Urgency>(starting.urgency);
  const [locale, setLocale] = useState<Locale>("en");
  const [speed, setSpeed] = useState<Speed>("steady");
  const [beat, setBeat] = useState(0);
  const [preview, setPreview] = useState<SignLanguagePreview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setPending(true);
      void (async () => {
        try {
          const response = await fetch("/api/sign-language", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, urgency, locale }),
            signal: controller.signal,
          });
          const payload: unknown = await response.json();
          if (!response.ok) {
            const message =
              payload && typeof payload === "object" && "error" in payload && typeof payload.error === "string"
                ? payload.error
                : "Could not build a gloss preview.";
            setError(message);
            setPreview(buildSignLanguagePreview({ text, urgency, locale }));
            return;
          }
          setPreview(payload as SignLanguagePreview);
          setError(null);
          setBeat(0);
        } catch (reason) {
          if (reason instanceof DOMException && reason.name === "AbortError") return;
          setPreview(buildSignLanguagePreview({ text, urgency, locale }));
          setError("The sign-language route did not respond. Showing the local gloss preview.");
        } finally {
          if (!controller.signal.aborted) setPending(false);
        }
      })();
    }, 180);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [text, urgency, locale]);

  useEffect(() => {
    if (!preview || preview.glossTokens.length === 0) return;
    const token = preview.glossTokens[beat] ?? preview.glossTokens[0];
    const delay = Math.max(280, token.holdMs * speedMultiplier[speed]);
    const timer = setTimeout(() => {
      setBeat((current) => (current + 1) % preview.glossTokens.length);
    }, delay);
    return () => clearTimeout(timer);
  }, [preview, beat, speed]);

  const active = preview?.glossTokens[beat] ?? preview?.glossTokens[0];
  const media = preview?.playback.externalMediaUrl;

  function applyPreset(id: string) {
    const preset = signPresets.find((item) => item.id === id);
    if (!preset) return;
    setText(preset.text);
    setUrgency(preset.urgency);
    setDraft("");
  }

  const stacked = mode !== "full";

  return (
    <div className={stacked ? "border border-line bg-card" : "grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]"}>
      <div className={stacked ? "" : "order-2 lg:order-1"}>
        <div className="avatar-slot" data-avatar-slot="video-webgl-sdk">
          {media ? (
            <video className="h-full min-h-60 w-full bg-black" src={media} controls playsInline />
          ) : (
            <FallbackFigure beat={beat} token={active?.gloss ?? ""} />
          )}
        </div>
        <p className="border-x border-b border-line px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-muted">
          {media ? "External media in the avatar slot" : "Fallback animator · slot ready for video, WebGL, or an avatar SDK"}
          {pending ? " · updating" : ""}
        </p>
        {preview ? (
          <div
            className="px-4 py-3 text-sm leading-6"
            style={{
              background: preview.playback.highContrast.background,
              color: preview.playback.highContrast.foreground,
            }}
          >
            {preview.alertSummary}
          </div>
        ) : null}
        <div className="flex flex-wrap gap-2 border-x border-b border-line p-3" aria-live="polite">
          {preview?.glossTokens.map((token, index) => (
            <span key={token.id} className="gloss-chip" data-active={index === beat}>
              {token.gloss}
              <span className="mt-1 block font-sans text-[0.68rem] normal-case tracking-normal opacity-80">
                {token.caption}
              </span>
            </span>
          ))}
        </div>
        {active ? (
          <p className="border-x border-b border-line px-3 py-2 text-sm">
            Caption: <span className="font-medium">{active.caption}</span>
            {preview ? <span className="text-muted"> — {preview.text}</span> : null}
          </p>
        ) : null}
        {error ? <p className="border-x border-b border-line px-3 py-2 text-sm text-clay">{error}</p> : null}
        {preview ? <p className="px-3 py-2 text-xs leading-5 text-muted">{preview.playback.note}</p> : null}
      </div>

      <div className={`flex flex-col gap-4 ${stacked ? "border-t border-line p-4" : ""}`}>
        <div>
          <p className="kicker">Scripts</p>
          <div className="mt-2 flex flex-col gap-2">
            {signPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`border px-3 py-2 text-left text-sm ${
                  text === preset.text ? "border-forest bg-forest text-paper" : "border-line bg-card"
                }`}
                aria-pressed={text === preset.text}
              >
                {preset.title}
              </button>
            ))}
          </div>
        </div>

        {mode !== "compact" ? (
          <form
            className="flex flex-col gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (draft.trim().length === 0) return;
              setText(draft.trim());
            }}
          >
            <label htmlFor={`sign-custom-${mode}`} className="text-sm">
              Custom text
            </label>
            <textarea
              id={`sign-custom-${mode}`}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={500}
              rows={3}
              className="border border-line bg-card px-3 py-2 text-sm"
              placeholder="Type an advisory to preview"
            />
            <button type="submit" className="btn">
              Preview signing
            </button>
          </form>
        ) : null}

        <fieldset className="border border-line p-3">
          <legend className="px-1 text-sm">Signing speed</legend>
          <div className="mt-2 flex gap-2">
            {(["slow", "steady", "fast"] as const).map((option) => (
              <button
                key={option}
                type="button"
                className={`border px-2 py-1 text-sm capitalize ${speed === option ? "border-ink bg-ink text-paper" : "border-line"}`}
                aria-pressed={speed === option}
                onClick={() => setSpeed(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>

        {mode === "full" ? (
          <div className="grid grid-cols-2 gap-2">
            <label className="text-sm">
              Urgency
              <select
                className="mt-1 w-full border border-line bg-card px-2 py-2"
                value={urgency}
                onChange={(event) => setUrgency(event.target.value as Urgency)}
              >
                {urgencies.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              Locale
              <select
                className="mt-1 w-full border border-line bg-card px-2 py-2"
                value={locale}
                onChange={(event) => setLocale(event.target.value as Locale)}
              >
                {locales.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : null}
      </div>
    </div>
  );
}
