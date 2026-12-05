import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Mark } from "@/components/brand/marks";
import { PageTransition } from "@/components/page-transition";
import { imageCreditList, typeCredits } from "@/data/credits";

export const metadata: Metadata = {
  title: "Credits",
  description: "Source, author, and licence for every image, typeface, and icon used on this site.",
};

const i = (index: number) => ({ "--i": index }) as React.CSSProperties;

export default function CreditsPage() {
  return (
    <PageTransition>
      <header className="shell pt-14 pb-12 lg:pt-20">
        <p className="kicker rise" style={i(0)}>
          Credits and licences
        </p>
        <h1 className="h-page rise mt-6 max-w-[16ch]" style={i(1)}>
          Whose work appears on this site
        </h1>
        <p className="lead rise mt-8 max-w-[58ch] text-fg-muted" style={i(2)}>
          Every photograph and satellite image here is third-party, openly licensed, and illustrative. None of it is
          fieldwork by this project, and none of it is a screenshot or an output of ALMA, ELMA, or Aetheris. Each
          picture is tagged &ldquo;Illustrative&rdquo; where it appears.
        </p>
      </header>

      <section className="shell" aria-labelledby="images-title">
        <h2 id="images-title" className="label border-t border-fg pt-4">
          Images
        </h2>
        <div>
          {imageCreditList.map((credit) => (
            <article
              key={credit.id}
              id={credit.id}
              className="record grid gap-x-10 gap-y-5 border-b border-rule py-8 md:grid-cols-[14rem_minmax(0,1fr)]"
              data-reveal
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-night-2">
                <Image
                  src={credit.src}
                  alt={credit.alt}
                  sizes="(min-width: 768px) 14rem, 100vw"
                  placeholder="blur"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div>
                <h3 className="h-sub">{credit.title}</h3>
                <dl className="small mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-[8rem_minmax(0,1fr)]">
                  <dt className="label pt-1">Author</dt>
                  <dd className="m-0">{credit.author}</dd>
                  <dt className="label pt-1">Licence</dt>
                  <dd className="m-0">
                    {credit.licenceUrl ? (
                      <a href={credit.licenceUrl} className="link" target="_blank" rel="noopener noreferrer">
                        {credit.licence}
                      </a>
                    ) : (
                      credit.licence
                    )}
                  </dd>
                  <dt className="label pt-1">Changes</dt>
                  <dd className="m-0">{credit.changes}</dd>
                  <dt className="label pt-1">Used on</dt>
                  <dd className="m-0">{credit.usedOn}</dd>
                  <dt className="label pt-1">Status</dt>
                  <dd className="m-0">Illustrative. Not generated, and not this project&apos;s own fieldwork.</dd>
                </dl>
                <a href={credit.sourceUrl} className="link-arrow mt-4" target="_blank" rel="noopener noreferrer">
                  Source on Wikimedia Commons
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell pad" aria-labelledby="made-title">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 id="made-title" className="label border-t border-fg pt-4">
              Drawn for this site
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-6" data-reveal>
              <Mark name="rieraa" size={56} title="Rieraa mark" />
              <Mark name="alma" size={56} title="ALMA mark" />
              <Mark name="elma" size={56} title="ELMA mark" />
              <Mark name="aetheris" size={56} title="Aetheris mark" />
            </div>
            <p className="mt-6 max-w-[56ch]">
              The Rieraa mark and wordmark, the ALMA, ELMA, and Aetheris marks, the three diagrams, the feature-phone
              drawing, and the sign-avatar figure were drawn for this site. They are not based on any organisation&apos;s
              logo. The avatar figure marks timing only; its poses are not signs.
            </p>
            <p className="small mt-4 max-w-[56ch] text-fg-muted">
              IGAD, GHACOF, Sentinel-1, Sentinel-2, Copernicus, ESA, NASA, MODIS, IMERG, and CHIRPS are named on this
              site to describe events, data sources, and image origins. Their logos are not used, and no partnership
              or endorsement is implied.
            </p>
          </div>

          <div>
            <h2 className="label border-t border-fg pt-4">Type and icons</h2>
            <ul className="mt-2">
              {typeCredits.map((font) => (
                <li key={font.name} className="grid gap-x-6 gap-y-1 border-b border-rule py-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <p className="label pt-1">{font.role}</p>
                  <p className="m-0">
                    <a href={font.url} className="link font-semibold" target="_blank" rel="noopener noreferrer">
                      {font.name}
                    </a>
                    <span className="small block text-fg-muted">
                      {font.author}. {font.licence}.
                    </span>
                  </p>
                </li>
              ))}
              <li className="grid gap-x-6 gap-y-1 border-b border-rule py-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <p className="label pt-1">Icons</p>
                <p className="m-0">
                  <a href="https://lucide.dev" className="link font-semibold" target="_blank" rel="noopener noreferrer">
                    Lucide
                  </a>
                  <span className="small block text-fg-muted">Lucide contributors. ISC License.</span>
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
