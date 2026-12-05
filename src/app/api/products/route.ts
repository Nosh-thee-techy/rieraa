import { NextRequest } from "next/server";
import { deployments } from "@/config/deployments";
import { evidenceByIds, getProduct, productSlugs, type ProductSlug } from "@/data/ecosystem";

function isSlug(value: string): value is ProductSlug {
  return productSlugs.includes(value as ProductSlug);
}

function serialize(slug: ProductSlug) {
  const product = getProduct(slug);
  const deployment = deployments[slug];
  return {
    ...product,
    deployUrl: deployment.deployUrl,
    repoUrl: deployment.repoUrl,
    deployStatus: deployment.deployStatus,
    repoStatus: deployment.repoStatus,
    proof: evidenceByIds(product.proofIds),
  };
}

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug");

  if (slug === null) {
    return Response.json({ products: productSlugs.map((item) => serialize(item)) });
  }

  if (!isSlug(slug)) {
    return Response.json({ error: "Unknown product. Use alma, elma, or aetheris." }, { status: 404 });
  }

  return Response.json({ product: serialize(slug) });
}
