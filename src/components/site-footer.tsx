import Link from "next/link";
import { Logo, Mark } from "@/components/brand/marks";
import { ContactLinks } from "@/components/contact-links";
import { contact } from "@/config/contact";
import { brand, productLines } from "@/data/brand";
import { products } from "@/data/ecosystem";

export function SiteFooter() {
  return (
    <footer className="on-night mt-auto">
      <div className="shell pad-sm">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Logo tone="bright" height={36} />
            <p className="mt-6 max-w-[22ch] font-serif text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)] leading-[1.15]">
              {brand.tagline.join(" ")}
            </p>
            <p className="small muted mt-5 max-w-md">
              {brand.descriptor}, by {brand.owner}. {brand.promise}
            </p>
          </div>

          <nav aria-label="Systems" className="lg:col-span-3">
            <p className="label">Systems</p>
            <ul className="mt-4 flex flex-col gap-3">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link href={`/${product.slug}`} className="group flex items-start gap-3 no-underline">
                    <Mark name={product.slug} tone="bright" size={24} className="mt-0.5 flex-none" />
                    <span>
                      <span className="link font-semibold">{product.name}</span>
                      <span className="fine muted block">{productLines[product.slug].verb}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="label">On the record</p>
            <ul className="small mt-4 flex flex-col gap-2.5">
              <li>
                <Link href="/evidence" className="link">
                  Evidence ledger
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="link">
                  Sign language studio
                </Link>
              </li>
              <li>
                <Link href="/#intertwine" className="link">
                  How the systems connect
                </Link>
              </li>
              <li>
                <Link href="/credits" className="link">
                  Image and type credits
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <section aria-labelledby="footer-contact" className="mt-12 border-t border-rule pt-8">
          <h2 id="footer-contact" className="label">
            Contact {contact.name}
          </h2>
          <ContactLinks variant="compact" className="mt-5" />
        </section>

        <div className="fine muted mt-10 grid gap-3 border-t border-rule pt-6 md:grid-cols-2">
          <p>
            Launch buttons open each product at its own address, in a new tab. Prototype screens stay distinct from
            the hackathon and GHACOF74 milestones.
          </p>
          <p className="md:text-right">
            Photographs and satellite images are illustrative and credited. Names of programmes and satellites are
            used descriptively; no endorsement is implied.
          </p>
        </div>
      </div>
    </footer>
  );
}
