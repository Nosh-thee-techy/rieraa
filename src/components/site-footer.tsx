import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:grid-cols-2">
        <div>
          <p className="font-serif text-xl">ALMA, ELMA, and Aetheris</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted">
            A proof-backed hub for Blessings Wanjiku. Educate, empower, inform, act, and be proactive.
            Placeholder product links stay labeled until the environment variables are set. Prototype
            screens stay distinct from the hackathon and GHACOF74 milestones.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap content-start gap-x-4 gap-y-2 text-sm sm:justify-end">
          <Link href="/alma" className="text-ink">
            ALMA
          </Link>
          <Link href="/elma" className="text-ink">
            ELMA
          </Link>
          <Link href="/aetheris" className="text-ink">
            Aetheris
          </Link>
          <Link href="/evidence" className="text-ink">
            Evidence
          </Link>
          <Link href="/accessibility" className="text-ink">
            Sign language
          </Link>
        </nav>
      </div>
    </footer>
  );
}
