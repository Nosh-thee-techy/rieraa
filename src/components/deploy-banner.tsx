import Link from "next/link";
import { ArrowUpRight, CircleCheck, CircleDashed, CodeXml, FileCheck2 } from "lucide-react";
import { deploymentStatusLabel, deployments, type DeploymentStatus } from "@/config/deployments";
import { evidenceByIds, getProduct, type ProductSlug } from "@/data/ecosystem";

function StatusBadge({ status, kind }: { status: DeploymentStatus; kind: "deploy" | "repo" }) {
  const live = status === "live";
  const Icon = live ? CircleCheck : CircleDashed;
  return (
    <span className="badge" data-tone={live ? "ok" : "quiet"}>
      <Icon size={12} aria-hidden="true" />
      {deploymentStatusLabel(status, kind)}
    </span>
  );
}

/**
 * Launch and repository links for one product, with their honest status beside them.
 * The repository button is left out for a product that has no repository address.
 */
export function LaunchActions({ slug, className }: { slug: ProductSlug; className?: string }) {
  const product = getProduct(slug);
  const deployment = deployments[slug];

  return (
    <div className={className}>
      <div className="flex flex-wrap gap-3">
        <a className="btn btn-accent" href={deployment.deployUrl} target="_blank" rel="noopener noreferrer">
          Launch {product.name}
          <ArrowUpRight size={18} className="nudge" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        {deployment.repoUrl ? (
          <a className="btn btn-ghost" href={deployment.repoUrl} target="_blank" rel="noopener noreferrer">
            <CodeXml size={18} aria-hidden="true" />
            View repository
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <StatusBadge status={deployment.deployStatus} kind="deploy" />
        <StatusBadge status={deployment.repoStatus} kind="repo" />
      </div>
    </div>
  );
}

/** The evidence records behind one product. */
export function ProofLinks({ slug, className }: { slug: ProductSlug; className?: string }) {
  const product = getProduct(slug);
  const proof = evidenceByIds(product.proofIds);

  return (
    <ul className={`flex flex-col ${className ?? ""}`}>
      {proof.map((item) => (
        <li key={item.id} className="border-t border-rule">
          <Link href={`/evidence#${item.id}`} className="group flex items-start gap-3 py-3 no-underline">
            <FileCheck2 size={18} className="mt-0.5 flex-none text-accent-text" aria-hidden="true" />
            <span className="small link">{item.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function DeployBanner({ slug }: { slug: ProductSlug }) {
  const product = getProduct(slug);

  return (
    <section aria-label={`${product.name} links and proof`}>
      <LaunchActions slug={slug} />
      <p className="label mt-8">On the record</p>
      <ProofLinks slug={slug} className="mt-3" />
    </section>
  );
}
