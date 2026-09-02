import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import {
  fromStaticProduct,
  searchStaticRegistry,
  slugify,
  type ProductReport,
} from "./product-report";
import { resolveProductImage } from "./product-image.server";

const MODEL = "google/gemini-3.7-flash";
const GATEWAY = "https://ai.gateway.lovable.dev/v1/chat/completions";

const SYSTEM_PROMPT = `You are a chemical & pharmaceutical safety analyst for a community education programme in India.
Given a product name, brand, or label text, produce a factual safety report.

STRICT CATEGORY ISOLATION — this is critical:
- If the item is a medicine / pharmaceutical / OTC drug (e.g. "Ondem MD 4" = Ondansetron 4mg, "Crocin" = Paracetamol), category MUST be "Medicine". Report the therapeutic active ingredient with strength, medical indication, precise dosage limits (e.g. "Max 8 mg per day for adults"), clinical contraindications, side effects, and safer herbal/therapeutic/lifestyle alternatives. NEVER mention cleaning agents, bleach or chlorinated compounds for a medicine.
- If the item is a household/industrial cleaning or pest product (e.g. "Lizol", "Harpic", bleach, detergent, pesticide), category MUST be "Household Chemical" or "Industrial Chemical". Report chemical composition with percentages, handling precautions (gloves, ventilation), toxic exposure limits/safe concentration, and eco-friendly alternatives (vinegar, baking soda, etc.). NEVER give medical dosages.
- Cosmetics/skincare => "Cosmetic". Personal hygiene => "Personal Care". Food additives/E-numbers => "Food Additive".
- If the term is not a real product at all, use category "Unknown" and say so honestly in the description.

Be precise and measurable. Use real regulatory values where you know them. Never invent a brand you don't recognise — if unsure of the brand, set brand to null and describe the generic molecule/compound instead.
Respond with JSON only.`;

const jsonShape = `{
  "name": string (verified product/brand name, cleaned),
  "brand": string|null,
  "category": "Medicine"|"Household Chemical"|"Industrial Chemical"|"Cosmetic"|"Personal Care"|"Food Additive"|"Unknown",
  "activeChemicals": string[] (active ingredient with strength, e.g. "Ondansetron 4 mg"),
  "purpose": string (one sentence),
  "indications": string (exact cause / medical or practical use case),
  "description": string (2-3 sentences),
  "composition": string[] (each key component, with % or mg where known),
  "safeLimit": string (measurable threshold, e.g. "Max 8 mg per day" or "Safe working concentration < 5%"),
  "dosageNotes": string (how to use safely),
  "precautions": string[] (3-6 hazard alerts / mishandling risks),
  "contraindications": string[] (who must avoid it),
  "sideEffects": string[],
  "alternatives": [{"name": string, "how": string, "why": string}] (2-3 milder/herbal options for medicines, eco-friendly for chemicals),
  "hazard": "Low"|"Moderate"|"High",
  "imageQuery": string (best web image search phrase for the real product pack)
}`;

async function callGateway(body: unknown) {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) throw new Error("AI is not configured for this project.");

  const res = await fetch(GATEWAY, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
    body: JSON.stringify(body),
  });

  if (res.status === 429) throw new Error("Too many lookups right now — try again in a moment.");
  if (res.status === 402)
    throw new Error("AI credits are exhausted for this workspace. Add credits to keep scanning.");
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Lookup failed (${res.status}): ${text.slice(0, 200)}`);
  }
  return (await res.json()) as any;
}

function parseJson(content: string): any {
  const cleaned = content
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  return JSON.parse(start >= 0 ? cleaned.slice(start, end + 1) : cleaned);
}

async function buildReport(term: string, extraContext?: string): Promise<ProductReport> {
  const data = await callGateway({
    model: MODEL,
    messages: [
      { role: "system", content: `${SYSTEM_PROMPT}\n\nJSON shape:\n${jsonShape}` },
      {
        role: "user",
        content: extraContext
          ? `Product/search term: "${term}".\nLabel text captured by OCR:\n"""${extraContext.slice(0, 2000)}"""`
          : `Product/search term: "${term}".`,
      },
    ],
    response_format: { type: "json_object" },
  });

  const raw = parseJson(data?.choices?.[0]?.message?.content ?? "{}");
  const name: string = raw.name || term;
  const brand: string | null = raw.brand ?? null;
  const category = raw.category ?? "Unknown";

  const image =
    category === "Unknown"
      ? null
      : await resolveProductImage(raw.imageQuery || name, brand, category);

  const arr = (v: unknown): string[] =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

  return {
    slug: slugify(`${brand ?? ""} ${name}`) || slugify(term),
    name,
    brand,
    category,
    activeChemicals: arr(raw.activeChemicals),
    purpose: raw.purpose ?? "",
    indications: raw.indications ?? raw.purpose ?? "",
    description: raw.description ?? "",
    composition: arr(raw.composition),
    safeLimit: raw.safeLimit ?? "No verified limit available — follow the printed label.",
    dosageNotes: raw.dosageNotes ?? "",
    precautions: arr(raw.precautions),
    contraindications: arr(raw.contraindications),
    sideEffects: arr(raw.sideEffects),
    alternatives: Array.isArray(raw.alternatives)
      ? raw.alternatives
          .filter((a: any) => a && typeof a.name === "string")
          .map((a: any) => ({ name: a.name, how: a.how ?? "", why: a.why ?? "" }))
      : [],
    hazard: ["Low", "Moderate", "High"].includes(raw.hazard) ? raw.hazard : "Moderate",
    imageUrl: image?.url ?? null,
    imageCredit: image?.credit ?? null,
    source: "web",
    disclaimer:
      category === "Medicine"
        ? "Educational information generated from public medical sources. Not a prescription — confirm dosage with a doctor or pharmacist."
        : "Educational information generated from public safety sources. Always confirm against the printed label.",
  };
}

/** Search: static registry first, then live web/AI lookup for unknown products. */
export const lookupProduct = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ term: z.string().min(1).max(200), labelText: z.string().max(4000).optional() }).parse(data),
  )
  .handler(async ({ data }): Promise<ProductReport> => {
    if (!data.labelText) {
      const local = searchStaticRegistry(data.term)[0];
      if (local && local.name.toLowerCase().includes(data.term.trim().toLowerCase())) {
        return fromStaticProduct(local);
      }
    }
    return buildReport(data.term, data.labelText);
  });

/** OCR: read the captured label photo, extract brand + ingredients, then build the report. */
export const scanLabel = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ imageDataUrl: z.string().min(50) }).parse(data))
  .handler(async ({ data }): Promise<{ ocrText: string; report: ProductReport }> => {
    const vision = await callGateway({
      model: MODEL,
      messages: [
        {
          role: "system",
          content:
            'You are an OCR engine for product labels. Read all visible text. Respond with JSON: {"brand": string|null, "productName": string, "ingredients": string[], "rawText": string}. If the photo shows no readable label, set productName to "".',
        },
        {
          role: "user",
          content: [
            { type: "text", text: "Read this product label." },
            { type: "image_url", image_url: { url: data.imageDataUrl } },
          ],
        },
      ],
      response_format: { type: "json_object" },
    });

    const ocr = parseJson(vision?.choices?.[0]?.message?.content ?? "{}");
    const term = [ocr.brand, ocr.productName].filter(Boolean).join(" ").trim();
    if (!term) throw new Error("No readable label text found — hold the pack steadier and retry.");

    const rawText = [term, ...(Array.isArray(ocr.ingredients) ? ocr.ingredients : [])].join(", ");
    const report = await buildReport(term, ocr.rawText || rawText);
    return { ocrText: rawText, report };
  });
