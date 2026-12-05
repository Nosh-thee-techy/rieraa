import type { ProductSlug } from "@/data/ecosystem";

/**
 * Live product and repository links.
 *
 * Set these in `.env.local` or in the Vercel project environment.
 * Defaults are placeholders so the hub builds with no secrets and no database.
 * A link stays marked "placeholder" until the env value differs from the default.
 *
 *   NEXT_PUBLIC_ALMA_DEPLOY_URL
 *   NEXT_PUBLIC_ALMA_REPO_URL
 *   NEXT_PUBLIC_ELMA_DEPLOY_URL
 *   NEXT_PUBLIC_ELMA_REPO_URL
 *   NEXT_PUBLIC_AETHERIS_DEPLOY_URL
 *   NEXT_PUBLIC_AETHERIS_REPO_URL
 */

export type DeploymentStatus = "placeholder" | "configured";

export type ProductDeployment = {
  slug: ProductSlug;
  deployUrl: string;
  repoUrl: string;
  deployStatus: DeploymentStatus;
  repoStatus: DeploymentStatus;
};

const DEFAULTS = {
  alma: {
    deploy: "https://alma-app.example.com",
    repo: "https://github.com/example/alma",
  },
  elma: {
    deploy: "https://elma-app.example.com",
    repo: "https://github.com/example/elma",
  },
  aetheris: {
    deploy: "https://aetheris-app.example.com",
    repo: "https://github.com/example/aetheris",
  },
} as const;

function readUrl(envName: string, fallback: string): { url: string; status: DeploymentStatus } {
  const raw = process.env[envName];
  const url = raw && raw.trim().length > 0 ? raw.trim() : fallback;
  return {
    url,
    status: url === fallback ? "placeholder" : "configured",
  };
}

function productDeployment(slug: ProductSlug): ProductDeployment {
  const defaults = DEFAULTS[slug];
  const envSlug = slug.toUpperCase();
  const deploy = readUrl(`NEXT_PUBLIC_${envSlug}_DEPLOY_URL`, defaults.deploy);
  const repo = readUrl(`NEXT_PUBLIC_${envSlug}_REPO_URL`, defaults.repo);

  return {
    slug,
    deployUrl: deploy.url,
    repoUrl: repo.url,
    deployStatus: deploy.status,
    repoStatus: repo.status,
  };
}

export const deployments: Record<ProductSlug, ProductDeployment> = {
  alma: productDeployment("alma"),
  elma: productDeployment("elma"),
  aetheris: productDeployment("aetheris"),
};

export function deploymentStatusLabel(status: DeploymentStatus, kind: "deploy" | "repo"): string {
  if (status === "configured") {
    return kind === "deploy" ? "Deploy URL configured" : "Repository URL configured";
  }
  return kind === "deploy" ? "Placeholder deploy URL" : "Placeholder repository URL";
}
