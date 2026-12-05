import type { ProductSlug } from "@/data/ecosystem";

/**
 * Brand language for the hub.
 *
 * Every factual statement here restates the product data in `ecosystem.ts`.
 * Nothing in this file adds a number, a user, a partner, an award, or a quote.
 */
export const brand = {
  name: "Rieraa",
  domain: "rieraa.co.ke",
  owner: "Blessings Wanjiku",
  descriptor: "Climate resilience and civic tech",
  tagline: ["See the flood coming.", "Show the record.", "Check the claim."],
  statement:
    "Rieraa is the home of ALMA, ELMA and Aetheris, three systems by Blessings Wanjiku for climate resilience and civic accountability in East Africa. One warns before the water rises. One keeps flood preparation and emergency response on the public record. One checks a flood claim against independent evidence before anything is released.",
  promise: "Every claim on this site carries its proof and its limits.",
  signLanguage: "A warning only counts if everyone can receive it.",
  proofLine: "The proof trail stays visible, and prototype work is not dressed up as production.",
} as const;

export const productLines: Record<ProductSlug, { line: string; verb: string; fullName: string }> = {
  alma: {
    line: "Two triggers, one early warning for the Omo-Turkana basin.",
    verb: "Warn",
    fullName: "Automated Land & Moisture Action",
  },
  elma: {
    line: "What the paper says, what the field shows, and where to go when the water comes.",
    verb: "Record",
    fullName: "El-Nino Local Monitoring & Accountability",
  },
  aetheris: {
    line: "No single source decides a flood claim.",
    verb: "Verify",
    fullName: "Multi-source flood claim verification",
  },
};
