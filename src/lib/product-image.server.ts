/** Resolves authentic product images from open web datasets (no AI-generated art). */

type ImageHit = { url: string; credit: string };

async function safeJson(url: string, init?: RequestInit): Promise<any | null> {
  try {
    const res = await fetch(url, {
      ...init,
      headers: {
        "user-agent": "SafeChemicalGuide/1.0 (community education app)",
        accept: "application/json",
        ...(init?.headers ?? {}),
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/** Real packaging photos for foods, drinks, cosmetics and household products. */
async function fromOpenFoodFacts(query: string): Promise<ImageHit | null> {
  for (const host of [
    "https://world.openfoodfacts.org",
    "https://world.openbeautyfacts.org",
    "https://world.openproductsfacts.org",
  ]) {
    const data = await safeJson(
      `${host}/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=5`,
    );
    const product = (data?.products ?? []).find(
      (p: any) => p?.image_front_url || p?.image_url,
    );
    const url = product?.image_front_url ?? product?.image_url;
    if (typeof url === "string" && url.startsWith("http")) {
      return { url, credit: "Open Food/Beauty Facts (community packaging photo)" };
    }
  }
  return null;
}

/** Wikipedia/Wikimedia image — good for drugs, compounds and known brands. */
async function fromWikipedia(query: string): Promise<ImageHit | null> {
  const data = await safeJson(
    `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      query,
    )}&gsrlimit=3&prop=pageimages&piprop=thumbnail&pithumbsize=800&format=json&origin=*`,
  );
  const pages = data?.query?.pages ? Object.values<any>(data.query.pages) : [];
  for (const page of pages) {
    const url = page?.thumbnail?.source;
    if (typeof url === "string" && url.startsWith("http")) {
      return { url, credit: `Wikimedia Commons — ${page.title}` };
    }
  }
  return null;
}

/** Open web image search fallback (DuckDuckGo). */
async function fromDuckDuckGo(query: string): Promise<ImageHit | null> {
  try {
    const tokenRes = await fetch(
      `https://duckduckgo.com/?q=${encodeURIComponent(query)}&iax=images&ia=images`,
      { headers: { "user-agent": "Mozilla/5.0" } },
    );
    const html = await tokenRes.text();
    const vqd = html.match(/vqd=["']?([\d-]+)["']?/)?.[1];
    if (!vqd) return null;
    const data = await safeJson(
      `https://duckduckgo.com/i.js?l=us-en&o=json&q=${encodeURIComponent(query)}&vqd=${vqd}&f=,,,&p=1`,
      { headers: { "user-agent": "Mozilla/5.0", referer: "https://duckduckgo.com/" } },
    );
    const hit = (data?.results ?? []).find((r: any) => typeof r?.image === "string");
    if (hit) return { url: hit.image as string, credit: `Web image — ${hit.source ?? "DuckDuckGo"}` };
  } catch {
    /* ignore */
  }
  return null;
}

export async function resolveProductImage(
  name: string,
  brand: string | null,
  category: string,
): Promise<ImageHit | null> {
  const base = [brand, name].filter(Boolean).join(" ").trim();
  const queries =
    category === "Medicine"
      ? [`${base} medicine pack`, `${base} tablet strip`, base]
      : [`${base} product pack`, base];

  for (const q of queries) {
    const hit =
      (await fromOpenFoodFacts(q)) ?? (await fromDuckDuckGo(q)) ?? (await fromWikipedia(q));
    if (hit) return hit;
  }
  return null;
}
