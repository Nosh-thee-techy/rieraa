import Link from "next/link";
import { deploymentStatusLabel, deployments } from "@/config/deployments";
import { evidenceByIds, getProduct, type ProductSlug } from "@/data/ecosystem";

export function DeployBanner({ slug, tone }: { slug: ProductSlug; tone: "forest" | "paper" | "ocean" }) {
  const product = getProduct(slug);
  const deployment = deployments[slug];
  const proof = evidenceByIds(product.proofIds);
  const onDark = tone !== "paper";

  return (
    <section className="deploy-banner" data-tone={tone} aria-label={`${product.name} deployment`}>
      <div className="flex flex-wrap items-center gap-2">
        <p className={`font-mono text-[0.68rem] uppercase tracking-[0.14em] ${onDark ? "text-mist" : "text-muted"}`}>
          {product.name} deploy
        </p>
        <span className="badge">{deploymentStatusLabel(deployment.deployStatus, "deploy")}</span>
        <span className="badge">{deploymentStatusLabel(deployment.repoStatus, "repo")}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <a className={onDark ? "btn btn-light" : "btn"} href={deployment.deployUrl} target="_blank" rel="noopener noreferrer">
          Launch Product
        </a>
        <a
          className={onDark ? "btn btn-light" : "btn btn-secondary"}
          href={deployment.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Repo
        </a>
      </div>
      <ul className="mt-4 flex flex-col gap-1 text-sm">
        {proof.map((item) => (
          <li key={item.id}>
            <Link href={`/evidence#${item.id}`} className={onDark ? "text-paper" : "text-ink"}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
