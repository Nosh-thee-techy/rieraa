import { NextRequest } from "next/server";
import {
  evidence,
  evidenceCategories,
  evidenceProducts,
  type EvidenceCategory,
  type EvidenceProduct,
} from "@/data/ecosystem";

function isProduct(value: string): value is EvidenceProduct {
  return evidenceProducts.includes(value as EvidenceProduct);
}

function isCategory(value: string): value is EvidenceCategory {
  return evidenceCategories.includes(value as EvidenceCategory);
}

export async function GET(request: NextRequest) {
  const product = request.nextUrl.searchParams.get("product");
  const category = request.nextUrl.searchParams.get("category");
  const q = request.nextUrl.searchParams.get("q");

  if (product && !isProduct(product)) {
    return Response.json(
      { error: "Unknown product filter. Use alma, elma, aetheris, or ecosystem." },
      { status: 400 },
    );
  }

  if (category && !isCategory(category)) {
    return Response.json(
      { error: "Unknown category filter. Use hackathon, forum, architecture, backtest, demo, or accessibility." },
      { status: 400 },
    );
  }

  if (q && q.length > 200) {
    return Response.json({ error: "Search query must be 200 characters or fewer." }, { status: 400 });
  }

  const needle = q?.trim().toLowerCase() ?? "";
  const items = evidence.filter((item) => {
    if (product && item.product !== product) return false;
    if (category && item.category !== category) return false;
    if (!needle) return true;
    const haystack = `${item.title} ${item.summary} ${item.sourceNote} ${item.dateLabel}`.toLowerCase();
    return haystack.includes(needle);
  });

  return Response.json({ items, count: items.length });
}
