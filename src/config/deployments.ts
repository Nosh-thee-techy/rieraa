import type { ProductSlug } from "@/data/ecosystem";

/**
 * Live product and repository links.
 *
 * The live product addresses and the public repository addresses are built
 * in below, so local runs and every deploy link to the real products and
 * their code with no environment setup. They are public addresses.
 *
 * To point a link somewhere else, set the matching variable in `.env.local`
 * or in the Vercel project environment:
 *
 *   NEXT_PUBLIC_ALMA_DEPLOY_URL        NEXT_PUBLIC_ALMA_REPO_URL
 *   NEXT_PUBLIC_ELMA_DEPLOY_URL        NEXT_PUBLIC_ELMA_REPO_URL
 *   NEXT_PUBLIC_AETHERIS_DEPLOY_URL    NEXT_PUBLIC_AETHERIS_REPO_URL
 *
 * A value that is not an http(s) address, or that is one of the old
 * placeholder addresses (example.com, github.com/example, and so on), is
 * ignored and the built-in address is used, so a leftover placeholder can
 * never replace a real link.
 */

/** "live": the link points at a real address. "unset": no address, nothing is linked. */
export type DeploymentStatus = "live" | "unset";

export type ProductDeployment = {
  slug: ProductSlug;
  deployUrl: string;
  deployStatus: DeploymentStatus;
  /** Null only for a product with no built-in repository and no override; the button is then hidden. */
  repoUrl: string | null;
  repoStatus: DeploymentStatus;
};

/** Set `repo` to null for a product whose code is not public; its repository button is then hidden. */
const DEFAULTS: Record<ProductSlug, { deploy: string; repo: string | null }> = {
  alma: {
    deploy: "https://alma-safe.vercel.app/",
    repo: "https://github.com/Nosh-thee-techy/ALMA",
  },
  elma: {
    deploy: "https://elma-gold.vercel.app/",
    repo: "https://github.com/Nosh-thee-techy/ELMA",
  },
  aetheris: {
    deploy: "https://aetheris-ashen.vercel.app/",
    repo: "https://github.com/Nosh-thee-techy/aetheris",
  },
};

const RESERVED_HOSTS = ["example.com", "example.org", "example.net"];
const PLACEHOLDER_GITHUB_OWNERS = ["example", "your-org"];

/** The trimmed address if it is a real http(s) link, otherwise null. */
function realUrl(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;

  const host = parsed.hostname.toLowerCase();
  if (RESERVED_HOSTS.some((reserved) => host === reserved || host.endsWith(`.${reserved}`))) return null;
  if (!host.includes(".")) return null;

  if (host === "github.com") {
    const owner = parsed.pathname.split("/")[1]?.toLowerCase() ?? "";
    if (PLACEHOLDER_GITHUB_OWNERS.includes(owner)) return null;
  }

  return value;
}

function productDeployment(slug: ProductSlug): ProductDeployment {
  const envSlug = slug.toUpperCase();
  const defaults = DEFAULTS[slug];
  const deployUrl = realUrl(process.env[`NEXT_PUBLIC_${envSlug}_DEPLOY_URL`]) ?? defaults.deploy;
  const repoUrl = realUrl(process.env[`NEXT_PUBLIC_${envSlug}_REPO_URL`]) ?? defaults.repo;

  return {
    slug,
    deployUrl,
    deployStatus: "live",
    repoUrl,
    repoStatus: repoUrl ? "live" : "unset",
  };
}

export const deployments: Record<ProductSlug, ProductDeployment> = {
  alma: productDeployment("alma"),
  elma: productDeployment("elma"),
  aetheris: productDeployment("aetheris"),
};

export function deploymentStatusLabel(status: DeploymentStatus, kind: "deploy" | "repo"): string {
  if (status === "live") {
    return kind === "deploy" ? "Live product link" : "Repository linked";
  }
  return kind === "deploy" ? "Product link not added" : "Repository link not added";
}
