"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  House,
  MessageSquareText,
  Pause,
  Play,
  TriangleAlert,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/components/motion";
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

const speeds: Speed[] = ["slow", "steady", "fast"];

const speedMultiplier: Record<Speed, number> = {
  slow: 1.55,
  steady: 1,
  fast: 0.62,
};

const presetIcons: Record<string, LucideIcon> = {
  "flood-alert": Waves,
  "shelter-check": House,
  "ward-update": ClipboardList,
};

/**
 * The fallback figure. Its four poses mark the beat of each gloss token so the
 * timing can be judged. The poses are not signs, and the page says so.
 */
function FallbackFigure({
  beat,
  token,
  count,
  paused,
}: {
  beat: number;
  token: string;
  count: number;
  paused: boolean;
}) {
  return (
    <div className="avatar-stage" data-beat={beat % 4} data-paused={paused}>
      <svg
        className="avatar-figure"
        viewBox="0 0 200 228"
        role="img"
        aria-label="Animated figure that marks the timing of each gloss. It is not a sign-language interpretation."
        fill="none"
        stroke="var(--on-dark)"
        strokeWidth="3.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M100 68v10" />
        <circle cx="100" cy="44" r="24" fill="var(--night-2)" />
        <path
          d="M62 98c0-12 8-20 20-20h36c12 0 20 8 20 20v96c0 8-6 14-14 14H76c-8 0-14-6-14-14z"
          fill="var(--night-2)"
        />
        <g className="avatar-arm upper-l">
          <path d="M74 96 58 138" />
          <g className="avatar-arm fore-l">
            <path d="M58 138 52 178" />
            <circle cx="52" cy="180" r="9" fill="var(--sun)" stroke="none" />
          </g>
        </g>
        <g className="avatar-arm upper-r">
          <path d="M126 96l16 42" />
          <g className="avatar-arm fore-r">
            <path d="M142 138l6 40" />
            <circle cx="148" cy="180" r="9" fill="var(--sun)" stroke="none" />
          </g>
        </g>
      </svg>
      <p key={token} className="avatar-token" aria-hidden="true">
        {token || "READY"}
      </p>
      <div className="beat-track" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <span key={index} data-state={index < beat ? "done" : index === beat ? "current" : "todo"} />
        ))}
      </div>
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

  // The loop starts on its own unless the visitor asked for reduced motion.
  // Either way, the pause control below always wins.
  const reducedMotion = usePrefersReducedMotion();
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);
  const playing = playChoice ?? !reducedMotion;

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

  const tokens = preview?.glossTokens ?? [];
  const beatIndex = tokens.length > 0 ? beat % tokens.length : 0;
  const active = tokens[beatIndex];
  const media = preview?.playback.externalMediaUrl;

  useEffect(() => {
    if (!playing || !preview || preview.glossTokens.length === 0) return;
    const count = preview.glossTokens.length;
    const token = preview.glossTokens[beat % count];
    const delay = Math.max(280, token.holdMs * speedMultiplier[speed]);
    const timer = setTimeout(() => {
      setBeat((current) => (current + 1) % count);
    }, delay);
    return () => clearTimeout(timer);
  }, [preview, beat, speed, playing]);

  function applyPreset(id: string) {
    const preset = signPresets.find((item) => item.id === id);
    if (!preset) return;
    setText(preset.text);
    setUrgency(preset.urgency);
    setDraft("");
  }

  function step(direction: 1 | -1) {
    if (tokens.length === 0) return;
    setBeat((current) => (((current % tokens.length) + direction + tokens.length) % tokens.length));
  }

  const stacked = mode !== "full";
  const speedIndex = speeds.indexOf(speed);

  return (
    <div className={stacked ? "" : "grid items-start gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)]"}>
      <div>
        <div className="on-night overflow-hidden rounded-[4px]">
          <div className="avatar-slot" data-avatar-slot="video-webgl-sdk">
            {media ? (
              <video className="h-full min-h-60 w-full bg-black" src={media} controls playsInline />
            ) : (
              <FallbackFigure beat={beatIndex} token={active?.gloss ?? ""} count={tokens.length} paused={!playing} />
            )}
          </div>

          {media ? null : (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-3 py-3">
              <div className="flex items-center gap-2">
                <button type="button" className="icon-btn" aria-label="Previous gloss" onClick={() => step(-1)}>
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={playing ? "Pause the signing loop" : "Play the signing loop"}
                  aria-pressed={!playing}
                  onClick={() => setPlayChoice(!playing)}
                >
                  {playing ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
                </button>
                <button type="button" className="icon-btn" aria-label="Next gloss" onClick={() => step(1)}>
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
              <div
                className="seg"
                role="group"
                aria-label="Signing speed"
                style={
                  {
                    "--seg-count": speeds.length,
                    "--seg-index": speedIndex,
                    "--seg-thumb": "var(--on-dark)",
                    "--seg-on": "var(--night)",
                  } as React.CSSProperties
                }
              >
                <span className="seg-thumb" aria-hidden="true" />
                {speeds.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className="capitalize"
                    style={{ minHeight: "2.25rem", paddingInline: "0.7rem", fontSize: "0.8125rem" }}
                    aria-pressed={speed === option}
                    onClick={() => setSpeed(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {preview ? (
            <div
              role="status"
              className="flex items-start gap-3 px-4 py-3 text-[1.0625rem] leading-snug font-semibold"
              style={{
                background: preview.playback.highContrast.background,
                color: preview.playback.highContrast.foreground,
              }}
            >
              <TriangleAlert size={20} className="mt-0.5 flex-none" aria-hidden="true" />
              {preview.alertSummary}
            </div>
          ) : (
            <div className="px-4 py-3 text-[1.0625rem] leading-snug text-fg-muted">Building the gloss preview</div>
          )}
        </div>

        <p className="label mt-3">
          {media ? "External media in the avatar slot" : "Fallback animator · slot ready for video, WebGL, or an avatar SDK"}
          {pending ? " · updating" : ""}
        </p>

        <ol className="mt-4 flex flex-wrap gap-2" aria-label="Gloss sequence">
          {tokens.map((token, index) => (
            <li
              key={token.id}
              className="gloss-chip"
              data-active={index === beatIndex}
              aria-current={index === beatIndex ? "step" : undefined}
            >
              {token.gloss}
              <small>{token.caption}</small>
            </li>
          ))}
        </ol>

        {active ? (
          <p className="small mt-4 border-t border-rule pt-4">
            <span className="label mr-2">Caption</span>
            <span className="font-semibold">{active.caption}</span>
            {preview ? <span className="muted"> — {preview.text}</span> : null}
          </p>
        ) : null}
        {error ? (
          <p className="small mt-3 flex items-start gap-2 text-danger" role="alert">
            <TriangleAlert size={16} className="mt-1 flex-none" aria-hidden="true" />
            {error}
          </p>
        ) : null}
        {preview ? <p className="fine muted mt-3">{preview.playback.note}</p> : null}
      </div>

      <div className={`flex flex-col gap-6 ${stacked ? "mt-6 border-t border-rule pt-6" : ""}`}>
        <div>
          <p className="label">Scripts</p>
          <div className="mt-3 flex flex-col gap-2">
            {signPresets.map((preset) => {
              const Icon = presetIcons[preset.id] ?? MessageSquareText;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className="preset"
                  aria-pressed={text === preset.text}
                >
                  <Icon size={18} className="flex-none" aria-hidden="true" />
                  {preset.title}
                </button>
              );
            })}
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
            <label htmlFor={`sign-custom-${mode}`} className="label">
              Custom text
            </label>
            <textarea
              id={`sign-custom-${mode}`}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={500}
              rows={3}
              className="field"
              placeholder="Type an advisory to preview"
            />
            <button type="submit" className="btn self-start">
              Preview signing
            </button>
          </form>
        ) : null}

        {mode === "full" ? (
          <div className="grid grid-cols-2 gap-3">
            <label className="label flex flex-col gap-2">
              Urgency
              <select
                className="field font-sans text-base normal-case tracking-normal"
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
            <label className="label flex flex-col gap-2">
              Locale
              <select
                className="field font-sans text-base normal-case tracking-normal"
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
