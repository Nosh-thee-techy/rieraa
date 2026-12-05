import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24">
      <p className="kicker">404</p>
      <h1 className="mt-3 font-serif text-5xl">This page is not in the hub.</h1>
      <p className="mt-4 text-muted">The suite routes are the hub, ALMA, ELMA, Aetheris, evidence, and sign language.</p>
      <Link href="/" className="btn mt-8">
        Back to the hub
      </Link>
    </div>
  );
}
