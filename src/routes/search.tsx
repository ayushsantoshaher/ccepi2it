import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import {
  Camera,
  CameraOff,
  Loader2,
  Search as SearchIcon,
  ScanLine,
  Sparkles,
} from "lucide-react";

import { Page, GlassCard } from "@/components/Page";
import { ReportCard } from "@/components/ReportCard";
import { products } from "@/data/products";
import { lookupProduct, scanLabel } from "@/lib/lookup.functions";
import { fromStaticProduct, searchStaticRegistry, type ProductReport } from "@/lib/product-report";

const searchSchema = z.object({ q: z.string().optional() });

export const Route = createFileRoute("/search")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Live Product & Medicine Safety Lookup | Safe Chemical Guide" },
      {
        name: "description",
        content:
          "Search any medicine, household chemical, cosmetic or food additive — or scan the label with your camera — and get verified ingredients, safe limits, precautions and safer alternatives.",
      },
      { property: "og:title", content: "Live Product & Medicine Safety Lookup" },
      {
        property: "og:description",
        content:
          "Real-time web and medical lookup with camera OCR scanning for chemical safety data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

const examples = ["Ondem MD 4", "Lizol Floor Cleaner", "Crocin Advance", "Harpic", "Dettol Soap"];

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const runLookup = useServerFn(lookupProduct);

  const [query, setQuery] = useState(q ?? "");
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<ProductReport | null>(
    products[0] ? fromStaticProduct(products[0]) : null,
  );

  const suggestions = useMemo(() => searchStaticRegistry(query).slice(0, 5), [query]);

  async function search(term: string) {
    const value = term.trim();
    if (!value) return;
    setOpen(false);
    setQuery(value);
    setError(null);
    setLoading(true);
    navigate({ search: { q: value }, replace: true });
    try {
      const result = await runLookup({ data: { term: value } });
      setReport(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lookup failed. Try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (q) void search(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Page
      eyebrow="Live lookup"
      title="Search & Scan"
      intro="Type any medicine, cleaner, cosmetic or food additive — even one that isn't in our registry — and we fetch its real composition, safe limits and safer swaps from live web and medical sources. Or hold the label up to your camera."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="relative">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void search(query);
            }}
            className="glass-strong flex items-center gap-3 rounded-2xl px-5 py-4"
          >
            <SearchIcon className="size-5 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              placeholder="Ondem MD 4, Lizol, paracetamol, E621…"
              className="w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground disabled:opacity-60"
            >
              {loading ? <Loader2 className="size-3.5 animate-spin" /> : <Sparkles className="size-3.5" />}
              {loading ? "Fetching" : "Look up"}
            </button>
          </form>

          {open && suggestions.length > 0 && (
            <ul className="glass-strong absolute z-20 mt-2 w-full overflow-hidden rounded-2xl">
              {suggestions.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => {
                      setOpen(false);
                      setQuery(p.name);
                      setReport(fromStaticProduct(p));
                      navigate({ search: { q: p.name }, replace: true });
                    }}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-secondary/60"
                  >
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      width={40}
                      height={40}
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
            {examples.map((c) => (
              <button
                key={c}
                onClick={() => void search(c)}
                className="rounded-full border border-border bg-card/70 px-3.5 py-1.5 text-xs backdrop-blur-md transition-colors hover:bg-card"
              >
                {c}
              </button>
            ))}
          </div>

          {error && (
            <p className="mt-4 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-xs text-danger">
              {error}
            </p>
          )}
        </div>

        <CameraScanner
          onReport={(r, term) => {
            setReport(r);
            setQuery(term);
            setError(null);
          }}
          onError={setError}
        />
      </div>

      <div className="mt-8">
        {loading ? (
          <GlassCard>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin text-primary" />
              Fetching verified composition, safe limits and alternatives for “{query}”…
            </div>
          </GlassCard>
        ) : report ? (
          <ReportCard report={report} />
        ) : (
          <GlassCard>
            <p className="text-sm text-muted-foreground">
              Search a product name to load its safety profile.
            </p>
          </GlassCard>
        )}
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-semibold">Curated registry</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setQuery(p.name);
                setReport(fromStaticProduct(p));
                navigate({ search: { q: p.name }, replace: true });
              }}
              className="glass rounded-2xl p-4 text-left transition-transform hover:-translate-y-0.5"
            >
              <p className="text-xs text-muted-foreground">{p.category}</p>
              <p className="mt-1 text-sm font-semibold">{p.name}</p>
              <p className="mt-2 text-xs text-muted-foreground">{p.chemicals[0]}</p>
            </button>
          ))}
        </div>
      </section>
    </Page>
  );
}

const scanSteps = [
  "Capturing frame from camera…",
  "Running OCR on the label text…",
  "Identifying brand & active chemicals…",
  "Fetching safety data & product image…",
];

function CameraScanner({
  onReport,
  onError,
}: {
  onReport: (report: ProductReport, term: string) => void;
  onError: (message: string) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [active, setActive] = useState(false);
  const [camError, setCamError] = useState<string | null>(null);
  const [step, setStep] = useState(-1);
  const [ocr, setOcr] = useState<string | null>(null);
  const runScan = useServerFn(scanLabel);

  useEffect(() => () => streamRef.current?.getTracks().forEach((t) => t.stop()), []);

  async function start() {
    setCamError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setActive(true);
    } catch {
      setCamError("Camera unavailable — grant permission, or upload a label photo instead.");
    }
  }

  function stop() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setActive(false);
  }

  async function analyse(imageDataUrl: string) {
    setOcr(null);
    setStep(0);
    const timers = scanSteps.map((_, i) => setTimeout(() => setStep(i), i * 900));
    try {
      const { ocrText, report } = await runScan({ data: { imageDataUrl } });
      setOcr(ocrText);
      onReport(report, report.name);
    } catch (e) {
      onError(e instanceof Error ? e.message : "Scan failed. Try again with a clearer photo.");
    } finally {
      timers.forEach(clearTimeout);
      setStep(-1);
    }
  }

  async function capture() {
    const video = videoRef.current;
    if (!active || !video || !video.videoWidth) {
      fileRef.current?.click();
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.min(video.videoWidth, 1280);
    canvas.height = Math.round((canvas.width / video.videoWidth) * video.videoHeight);
    canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
    await analyse(canvas.toDataURL("image/jpeg", 0.8));
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => void analyse(String(reader.result));
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  const busy = step >= 0;

  return (
    <div className="glass-strong rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-base font-semibold">
          <Camera className="size-4 text-primary" /> Scan the label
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
              Start the camera and hold the pack steady, or upload a photo of the label.
            </p>
          </div>
        )}
        <div className="pointer-events-none absolute inset-6 rounded-lg border border-primary/70">
          <span className="scanline absolute inset-x-0 top-0 h-0.5" />
        </div>
      </div>

      <button
        onClick={() => void capture()}
        disabled={busy}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
      >
        {busy ? <Loader2 className="size-4 animate-spin" /> : <ScanLine className="size-4" />}
        {busy ? scanSteps[step] : active ? "Capture & read label" : "Upload a label photo"}
      </button>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={onFile}
        className="hidden"
      />

      {ocr && (
        <p className="mt-3 rounded-xl border border-safe/30 bg-safe/10 px-3 py-2 text-xs text-foreground">
          OCR read: {ocr}
        </p>
      )}
      {camError && <p className="mt-3 text-xs text-danger">{camError}</p>}
      <p className="mt-3 text-[11px] text-muted-foreground">
        Label text is read on our server and matched against live medical and chemical sources.
        Always confirm against the printed pack.
      </p>
    </div>
  );
}
