import { products, type Product } from "@/data/products";

export type ReportCategory =
  | "Medicine"
  | "Household Chemical"
  | "Cosmetic"
  | "Food Additive"
  | "Industrial Chemical"
  | "Personal Care"
  | "Unknown";

export type ReportAlternative = {
  name: string;
  how: string;
  why: string;
};

export type ProductReport = {
  slug: string;
  name: string;
  brand: string | null;
  category: ReportCategory;
  activeChemicals: string[];
  purpose: string;
  indications: string;
  description: string;
  composition: string[];
  safeLimit: string;
  dosageNotes: string;
  precautions: string[];
  contraindications: string[];
  sideEffects: string[];
  alternatives: ReportAlternative[];
  hazard: "Low" | "Moderate" | "High";
  imageUrl: string | null;
  imageCredit: string | null;
  source: "registry" | "community" | "web";
  disclaimer: string;
};

export const MEDICAL_CATEGORIES: ReportCategory[] = ["Medicine"];

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

/** Turn a hardcoded registry product into the unified report schema. */
export function fromStaticProduct(p: Product): ProductReport {
  return {
    slug: p.id,
    name: p.name,
    brand: null,
    category: p.category as ReportCategory,
    activeChemicals: p.chemicals,
    purpose: p.purpose,
    indications: p.purpose,
    description: `${p.name} contains ${p.chemicals.join(", ")}. ${p.purpose}`,
    composition: p.chemicals,
    safeLimit: p.limitLabel,
    dosageNotes: p.safeUse.join(" "),
    precautions: p.precautions,
    contraindications: [],
    sideEffects: [],
    alternatives: [
      {
        name: p.alternative.name,
        how: p.alternative.how,
        why: `Lower toxicity (${p.alternative.toxicity}/5) and lower environmental impact than the original.`,
      },
    ],
    hazard: p.hazard,
    imageUrl: p.image,
    imageCredit: null,
    source: "registry",
    disclaimer:
      "Community education material — always confirm against the printed label and a qualified professional.",
  };
}

export function searchStaticRegistry(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.chemicals.some((c) => c.toLowerCase().includes(q)),
  );
}

export const hazardTone: Record<ProductReport["hazard"], string> = {
  Low: "bg-safe/15 text-safe border-safe/30",
  Moderate: "bg-caution/15 text-caution border-caution/30",
  High: "bg-danger/15 text-danger border-danger/30",
};

export const categoryTone: Record<string, string> = {
  Medicine: "bg-primary/15 text-primary border-primary/30",
  "Household Chemical": "bg-caution/15 text-caution border-caution/30",
  "Industrial Chemical": "bg-danger/15 text-danger border-danger/30",
  Cosmetic: "bg-accent text-accent-foreground border-border",
  "Personal Care": "bg-accent text-accent-foreground border-border",
  "Food Additive": "bg-safe/15 text-safe border-safe/30",
  Unknown: "bg-muted text-muted-foreground border-border",
};
