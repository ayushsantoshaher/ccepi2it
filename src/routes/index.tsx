import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/Page";
import { products } from "@/data/products";
import { HazardTag } from "@/components/ProductProfile";
import heroImg from "@/assets/hero-products.jpg";
import { ArrowRight, Camera, Gauge, Leaf, Search, Siren, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Safe Chemical & Product Guide | Community Engagement Programme" },
      {
        name: "description",
        content:
          "Search everyday medicines, cleaners, cosmetics and food additives for safe limits, hazards, first aid and eco-friendly alternatives.",
      },
      { property: "og:title", content: "Safe Chemical & Product Guide" },
      {
        property: "og:description",
        content:
          "Know what is in your daily products: safe limits, hazard ratings and greener swaps.",
      },
    ],
  }),
  component: Home,
});

const features = [
  {
    to: "/search" as const,
    icon: Search,
    title: "Smart search & product profile",
    body: "Instant autocomplete across medicines, household chemicals, cosmetics and food additives.",
  },
  {
    to: "/search" as const,
    icon: Camera,
    title: "Scan a label with your camera",
    body: "Point at a label or barcode — vision matching reads ingredients and returns safe limits.",
  },
  {
    to: "/calculator" as const,
    icon: Gauge,
    title: "Chemical risk calculator",
    body: "Enter your daily usage and see it measured against the recommended safety limit.",
  },
  {
    to: "/alternatives" as const,
    icon: Leaf,
    title: "Side-by-side comparison",
    body: "Compare toxicity, environmental impact, cost and precautions for any two products.",
  },
];

function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        <section className="mx-auto max-w-6xl px-5 pt-12 pb-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="rise-in">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-md">
                <Sparkles className="size-3.5 text-primary" />
                Chemical Use in Daily Life
              </span>
              <h1 className="mt-5 text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl">
                Community Engagement Programme: Safe Chemical &amp; Product Guide
              </h1>
              <p className="mt-4 max-w-xl text-base text-muted-foreground">
                A student-built, open registry of the chemicals we live with every day — what they
                do, how much is genuinely safe, what to do in an accident, and what greener option
                works just as well.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/search"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Search className="size-4" /> Search a product
                </Link>
                <Link
                  to="/emergency"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-5 py-3 text-sm font-medium backdrop-blur-md transition-colors hover:bg-card"
                >
                  <Siren className="size-4 text-danger" /> First-aid guide
                </Link>
              </div>
              <dl className="mt-8 flex flex-wrap gap-6">
                {[
                  ["8", "products profiled"],
                  ["4", "categories tracked"],
                  ["100%", "with a safer swap"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <dt className="text-2xl font-semibold">{n}</dt>
                    <dd className="text-xs text-muted-foreground">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="glass rise-in overflow-hidden rounded-3xl p-2">
              <img
                src={heroImg}
                alt="Eco-friendly cleaning products with lemon, vinegar and baking soda"
                width={1536}
                height={1024}
                className="w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-10">
          <h2 className="mb-5 text-xl font-semibold">What you can do here</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Link
                key={f.title}
                to={f.to}
                className="glass rounded-2xl p-5 transition-transform hover:-translate-y-1"
              >
                <f.icon className="size-5 text-primary" />
                <h3 className="mt-3 text-base font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="text-xl font-semibold">Recently reviewed products</h2>
            <Link
              to="/search"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary"
            >
              Browse all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 6).map((p) => (
              <Link
                key={p.id}
                to="/search"
                search={{ q: p.name }}
                className="glass overflow-hidden rounded-2xl transition-transform hover:-translate-y-1"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={768}
                  height={768}
                  className="h-36 w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-xs text-muted-foreground">{p.category}</p>
                  <h3 className="mt-1 text-base font-semibold">{p.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{p.purpose}</p>
                  <div className="mt-3">
                    <HazardTag hazard={p.hazard} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
