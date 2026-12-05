import type { Metadata } from "next";
import Link from "next/link";
import { SignLanguageStudio } from "@/components/sign-language-studio";

export const metadata: Metadata = {
  title: "Sign language",
  description:
    "Sign language avatar studio for flood alerts, shelter checks, and ward relief updates.",
};

const connections = [
  {
    href: "/alma",
    name: "ALMA",
    detail: "Early-warning guidance can be previewed as gloss and captions, not only as sound.",
  },
  {
    href: "/elma",
    name: "ELMA",
    detail: "Shelter checks and ward flood-prep updates sit next to USSD, SMS, voice, and the web.",
  },
  {
    href: "/aetheris",
    name: "Aetheris",
    detail: "A verified alert is only useful if people who do not hear it can still receive it.",
  },
];

export default function AccessibilityPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <p className="kicker">Accessibility studio</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.05]">
        Sign language for the moments that cannot wait
      </h1>
      <p className="mt-5 max-w-2xl leading-7 text-muted">
        Choose a preset or type an advisory. The studio shows sign gloss, a plain-language caption, and a
        high-contrast summary. The figure is a fallback animator. Put a video, WebGL scene, or avatar SDK in
        the slot marked for media when you have one. This preview is not a certified interpretation.
      </p>
      <div className="mt-10">
        <SignLanguageStudio mode="full" initialPresetId="flood-alert" />
      </div>
      <section className="mt-14 border-t border-line pt-10">
        <h2 className="font-serif text-3xl">Where the same warning lands</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {connections.map((item) => (
            <Link key={item.href} href={item.href} className="border border-line bg-card p-5 no-underline">
              <p className="font-serif text-2xl text-ink">{item.name}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{item.detail}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
