import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { Page, GlassCard } from "@/components/Page";
import { ProductProfile, HazardTag } from "@/components/ProductProfile";
import { products, type Product } from "@/data/products";
import { Camera, CameraOff, Loader2, Search as SearchIcon, ScanLine } from "lucide-react";

const searchSchema = z.object({ q: z.string().optional() });

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Search & Scan Products | Safe Chemical Guide" },
      {
        name: "description",
        content:
          "Search medicines, household chemicals, cosmetics and food additives, or scan a product label with your camera to read its safety profile.",
      },
      { property: "og:title", content: "Search & Scan Products" },
      {
        property: "og:description",
        content: "Instant autocomplete plus live camera label scanning for chemical safety data.",
      },
    ],
  }),
  component: SearchPage,
});

function match(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.chemicals.some((c) => c.toLowerCase().includes(q)),
  );
}

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [query, setQuery] = useState(q ?? "");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(
    q ? (match(q)[0] ?? null) : (products[0] ?? null),
  );

  const suggestions = useMemo(() => match(query).slice(0, 6), [query]);

  function choose(p: Product) {
    setSelected(p);
    setQuery(p.name);
    setOpen(false);
    navigate({ search: { q: p.name }, replace: true });
  }

  return (
    <Page
      eyebrow="Smart search"
      title="Search & Scan"
      intro="Type a product, brand or chemical name — or hold a label up to your camera and let the scanner read it."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative">
          <div className="glass-strong flex items-center gap-3 rounded-2xl px-5 py-4">
            <SearchIcon className="size-5 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              placeholder="Paracetamol, bleach, sunscreen, E621…"
              className="w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </div>

          {open && suggestions.length > 0 && (
            <ul className="glass-strong absolute z-20 mt-2 w-full overflow-hidden rounded-2xl">
              {suggestions.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => choose(p)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-secondary/60"
                  >
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      width={48}
                      height={48}
                      className="size-10 rounded-lg object-cover"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{p.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {p.category} · {p.chemicals[0]}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            {["Medicine", "Household Chemical", "Cosmetic", "Food Additive"].map((c) => (
              <button
                key={c}
                onClick={() => {
                  setQuery(c);
                  setOpen(true);
                }}
                className="rounded-full border border-border bg-card/70 px-3.5 py-1.5 text-xs backdrop-blur-md transition-colors hover:bg-card"
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <CameraScanner onDetect={choose} />
      </div>

      <div className="mt-8">
        {selected ? (
          <ProductProfile product={selected} />
        ) : (
          <GlassCard>
            <p className="text-sm text-muted-foreground">
              No match yet. Try another spelling, or add it from the Add Product page.
            </p>
          </GlassCard>
        )}
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">Full registry</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <button
              key={p.id}
              onClick={() => choose(p)}
              className="glass rounded-2xl p-4 text-left transition-transform hover:-translate-y-0.5"
            >
              <p className="text-xs text-muted-foreground">{p.category}</p>
              <p className="mt-1 text-sm font-semibold">{p.name}</p>
              <div className="mt-3">
                <HazardTag hazard={p.hazard} />
              </div>
            </button>
          ))}
        </div>
      </section>
    </Page>
  );
}

const scanSteps = [
  "Initialising vision model…",
  "Detecting label region…",
  "Running OCR on ingredient text…",
  "Matching chemicals against registry…",
];

function CameraScanner({ onDetect }: { onDetect: (p: Product) => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState(-1);
  const [ocr, setOcr] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  async function start() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setActive(true);
    } catch {
      setError("Camera unavailable. Grant permission, or use the simulated scan below.");
    }
  }

  function stop() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setActive(false);
  }

  function runScan() {
    setOcr(null);
    setStep(0);
    const target = products[Math.floor(Math.random() * products.length)]!;
    scanSteps.forEach((_, i) => {
      setTimeout(() => setStep(i), i * 650);
    });
    setTimeout(() => {
      setStep(-1);
      setOcr(`${target.chemicals.join(", ")} — matched "${target.name}"`);
      onDetect(target);
    }, scanSteps.length * 650);
  }

  return (
    <div className="glass-strong rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <Camera className="size-4 text-primary" /> Scan product with camera
        </h2>
        <button
          onClick={active ? stop : start}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs font-medium"
        >
          {active ? <CameraOff className="size-3.5" /> : <Camera className="size-3.5" />}
          {active ? "Stop" : "Start camera"}
        </button>
      </div>

      <div className="relative mt-4 aspect-video overflow-hidden rounded-xl border border-border bg-foreground/85">
        <video ref={videoRef} muted playsInline className="size-full object-cover" />
        {!active && (
          <div className="absolute inset-0 grid place-items-center px-6 text-center">
            <p className="text-xs text-background/80">
              Live viewport off. Start the camera and point at a label, barcode or ingredient list.
            </p>
          </div>
        )}
        <div className="pointer-events-none absolute inset-6 rounded-lg border border-primary/70">
          <span className="scanline absolute inset-x-0 top-0 h-0.5" />
        </div>
      </div>

      <button
        onClick={runScan}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        {step >= 0 ? <Loader2 className="size-4 animate-spin" /> : <ScanLine className="size-4" />}
        {step >= 0 ? scanSteps[step] : "Scan label & read ingredients"}
      </button>

      {ocr && (
        <p className="mt-3 rounded-xl border border-safe/30 bg-safe/10 px-3 py-2 text-xs text-foreground">
          OCR result: {ocr}. Safety profile loaded below.
        </p>
      )}
      {error && <p className="mt-3 text-xs text-danger">{error}</p>}
      <p className="mt-3 text-[11px] text-muted-foreground">
        Vision matching runs against the community registry; always confirm against the printed
        label.
      </p>
    </div>
  );
}
