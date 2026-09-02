import { useState } from "react";
import {
  AlertTriangle,
  Beaker,
  CheckCircle2,
  Database,
  FlaskConical,
  Gauge,
  Leaf,
  Pill,
  ShieldAlert,
  Target,
} from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { categoryTone, hazardTone, type ProductReport } from "@/lib/product-report";

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
        <span className="text-primary">{icon}</span>
        {title}
      </h3>
      <div className="text-sm text-muted-foreground">{children}</div>
    </section>
  );
}

function Bullets({ items, tone }: { items: string[]; tone?: "warn" }) {
  if (!items.length) return <p className="text-sm text-muted-foreground">Not reported.</p>;
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={
            tone === "warn"
              ? "rounded-xl border border-caution/25 bg-caution/10 px-3 py-2 text-foreground"
              : "flex gap-2"
          }
        >
          {tone === "warn" ? null : (
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
          )}
          {item}
        </li>
      ))}
    </ul>
  );
}

function ImagePanel({ report }: { report: ProductReport }) {
  const [broken, setBroken] = useState(false);
  const showImage = report.imageUrl && !broken;

  return (
    <div className="relative min-h-56 bg-secondary/50">
      {showImage ? (
        <img
          src={report.imageUrl!}
          alt={`${report.name} product packaging`}
          loading="lazy"
          onError={() => setBroken(true)}
          className="size-full object-contain p-6 md:object-cover md:p-0"
        />
      ) : (
        <div className="grid size-full place-items-center px-6 py-10 text-center">
          <div>
            {report.category === "Medicine" ? (
              <Pill className="mx-auto size-8 text-primary" />
            ) : (
              <FlaskConical className="mx-auto size-8 text-primary" />
            )}
            <p className="mt-3 text-xs text-muted-foreground">
              No verified web photograph found for this product yet.
            </p>
          </div>
        </div>
      )}
      <span
        className={`absolute top-4 left-4 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md ${
          categoryTone[report.category] ?? categoryTone["Unknown"]
        }`}
      >
        {report.category}
      </span>
      {report.imageCredit && showImage && (
        <span className="absolute right-3 bottom-3 left-3 truncate rounded-lg bg-card/85 px-2 py-1 text-[10px] text-muted-foreground backdrop-blur-md">
          {report.imageCredit}
        </span>
      )}
    </div>
  );
}

export function ReportCard({ report }: { report: ProductReport }) {
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [saveMsg, setSaveMsg] = useState<string | null>(null);

  async function save() {
    setSaveState("saving");
    setSaveMsg(null);
    const { error } = await supabase.from("community_products").insert({
      slug: `${report.slug}-${Date.now().toString(36)}`,
      name: report.name,
      brand: report.brand,
      category: report.category,
      active_chemicals: report.activeChemicals,
      purpose: report.purpose,
      description: report.description,
      safe_limit: report.safeLimit,
      dosage_notes: report.dosageNotes,
      precautions: report.precautions,
      contraindications: report.contraindications,
      alternatives: report.alternatives,
      hazard: report.hazard,
      image_url: report.imageUrl,
      source: report.source,
    });
    if (error) {
      setSaveState("error");
      setSaveMsg(error.message);
    } else {
      setSaveState("saved");
    }
  }

  return (
    <article className="glass-strong rise-in overflow-hidden rounded-2xl">
      <div className="grid gap-0 md:grid-cols-[minmax(0,320px)_1fr]">
        <ImagePanel report={report} />

        <div className="grid gap-6 p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                {report.brand && (
                  <p className="text-xs tracking-wide text-muted-foreground uppercase">
                    {report.brand}
                  </p>
                )}
                <h2 className="text-2xl font-semibold">{report.name}</h2>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${hazardTone[report.hazard]}`}
              >
                <ShieldAlert className="size-3.5" />
                {report.hazard} hazard
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {report.activeChemicals.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs"
                >
                  <Beaker className="size-3.5 text-muted-foreground" />
                  {c}
                </span>
              ))}
            </div>
          </div>

          {report.description && (
            <Section icon={<Target className="size-4" />} title="Description & overview">
              {report.description}
            </Section>
          )}

          <Section
            icon={<Target className="size-4" />}
            title={report.category === "Medicine" ? "Indication / cause of use" : "Purpose & use case"}
          >
            {report.indications || report.purpose}
          </Section>

          <Section icon={<Beaker className="size-4" />} title="Contents & key components">
            <Bullets items={report.composition.length ? report.composition : report.activeChemicals} />
          </Section>

          <Section
            icon={<Gauge className="size-4" />}
            title={report.category === "Medicine" ? "Measurable dosage limit" : "Measurable safe limit"}
          >
            <p className="rounded-xl border border-border bg-secondary/50 px-4 py-3 text-foreground">
              {report.safeLimit}
            </p>
            {report.dosageNotes && <p className="mt-2">{report.dosageNotes}</p>}
          </Section>

          <Section icon={<ShieldAlert className="size-4" />} title="Safety precautions & warnings">
            <Bullets items={report.precautions} tone="warn" />
          </Section>

          {report.contraindications.length > 0 && (
            <Section
              icon={<AlertTriangle className="size-4" />}
              title={report.category === "Medicine" ? "Contraindications" : "Do not use when"}
            >
              <Bullets items={report.contraindications} />
            </Section>
          )}

          {report.sideEffects.length > 0 && (
            <Section icon={<AlertTriangle className="size-4" />} title="Side effects / exposure effects">
              <Bullets items={report.sideEffects} />
            </Section>
          )}

          <Section
            icon={<Leaf className="size-4" />}
            title={
              report.category === "Medicine"
                ? "Milder / herbal alternatives"
                : "Eco-friendly, less harmful alternatives"
            }
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {report.alternatives.map((a) => (
                <div key={a.name} className="rounded-xl border border-safe/30 bg-safe/10 p-4">
                  <p className="text-sm font-semibold text-foreground">{a.name}</p>
                  <p className="mt-1 text-xs">{a.how}</p>
                  {a.why && <p className="mt-2 text-xs text-safe">{a.why}</p>}
                </div>
              ))}
              {report.alternatives.length === 0 && <p>No safer substitute recorded.</p>}
            </div>
          </Section>

          <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
            <button
              onClick={save}
              disabled={saveState === "saving" || saveState === "saved"}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {saveState === "saved" ? (
                <CheckCircle2 className="size-4" />
              ) : (
                <Database className="size-4" />
              )}
              {saveState === "saving"
                ? "Saving…"
                : saveState === "saved"
                  ? "Saved to community database"
                  : "Save to Community Database"}
            </button>
            <span className="text-xs text-muted-foreground">
              Source: {report.source === "web" ? "live web & medical lookup" : report.source}
            </span>
          </div>
          {saveMsg && <p className="text-xs text-danger">{saveMsg}</p>}

          <p className="text-[11px] text-muted-foreground">{report.disclaimer}</p>
        </div>
      </div>
    </article>
  );
}
