import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Page, GlassCard } from "@/components/Page";
import { Check, Plus, Upload } from "lucide-react";

export const Route = createFileRoute("/add-product")({
  head: () => ({
    meta: [
      { title: "Add a Product to the Registry | Safe Chemical Guide" },
      {
        name: "description",
        content:
          "Submit a new medicine, household chemical, cosmetic or food additive with its active chemicals, safe limits, precautions and eco alternative.",
      },
      { property: "og:title", content: "Add a Product to the Community Registry" },
      {
        property: "og:description",
        content: "Students and community members can extend the shared chemical safety registry.",
      },
    ],
  }),
  component: AddProduct;
});

type Draft = {
  name: string;
  category: string;
  chemicals: string;
  limits: string;
  precautions: string;
  image: string;
  alternative: string;
};

const empty: Draft = {
  name: "",
  category: "Household Chemical",
  chemicals: "",
  limits: "",
  precautions: "",
  image: "",
  alternative: "",
};

function AddProduct() {
  const [draft, setDraft] = useState<Draft>(empty);
  const [submitted, setSubmitted] = useState<Draft[]>([]);

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.name.trim()) return;
    setSubmitted((s) => [draft, ...s]);
    setDraft(empty);
  }

  return (
    <Page
      eyebrow="Registry"
      title="Add a Product"
      intro="Found something the guide is missing? Submit it here and it joins the community review queue."
    >
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <GlassCard>
          <form onSubmit={submit} className="grid gap-5">
            <Field label="Product name">
              <input
                required
                value={draft.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="e.g. Toilet Bowl Acid Cleaner"
                className={inputCls}
              />
            </Field>

            <Field label="Category">
              <select
                value={draft.category}
                onChange={(e) => set("category", e.target.value)}
                className={inputCls}
              >
                {["Medicine", "Household Chemical", "Cosmetic", "Food Additive"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>

            <Field label="Active chemicals" hint="Comma separated">
              <input
                value={draft.chemicals}
                onChange={(e) => set("chemicals", e.target.value)}
                placeholder="Hydrochloric acid 10%, Surfactants"
                className={inputCls}
              />
            </Field>

            <Field label="Recommended limits">
              <input
                value={draft.limits}
                onChange={(e) => set("limits", e.target.value)}
                placeholder="e.g. 50 ml per use, max once daily"
                className={inputCls}
              />
            </Field>

            <Field label="Precaution steps">
              <textarea
                rows={4}
                value={draft.precautions}
                onChange={(e) => set("precautions", e.target.value)}
                placeholder="Wear gloves. Never mix with bleach. Ventilate the bathroom."
                className={inputCls}
              />
            </Field>

            <Field label="Image URL or upload">
              <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
                <input
                  value={draft.image}
                  onChange={(e) => set("image", e.target.value)}
                  placeholder="https://…"
                  className={inputCls}
                />
                <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-card/70 px-4 py-3 text-sm">
                  <Upload className="size-4" /> Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) set("image", f.name);
                    }}
                  />
                </label>
              </div>
            </Field>

            <Field label="Eco-friendly alternative">
              <input
                value={draft.alternative}
                onChange={(e) => set("alternative", e.target.value)}
                placeholder="Citric acid descaler + brush"
                className={inputCls}
              />
            </Field>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Plus className="size-4" /> Submit to registry
            </button>
          </form>
        </GlassCard>

        <div className="grid content-start gap-4">
          <GlassCard>
            <h2 className="text-base font-semibold">Submission checklist</h2>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
              {[
                "Copy chemical names exactly as printed on the label.",
                "Quote limits with a unit — mg, ml or % concentration.",
                "List precautions as actions, not warnings.",
                "Suggest an alternative you have actually tried.",
              ].map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-safe" />
                  {t}
                </li>
              ))}
            </ul>
          </GlassCard>

          {submitted.length > 0 && (
            <GlassCard>
              <h2 className="text-base font-semibold">Pending review ({submitted.length})</h2>
              <ul className="mt-3 grid gap-3">
                {submitted.map((s, i) => (
                  <li key={i} className="rounded-xl border border-border bg-secondary/45 p-3">
                    <p className="text-sm font-medium">{s.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.category}
                      {s.chemicals ? ` · ${s.chemicals}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </GlassCard>
          )}
        </div>
      </div>
    </Page>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-card/70 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium">
        {label}
        {hint && <span className="ml-2 text-xs text-muted-foreground">{hint}</span>}
      </span>
      {children}
    </label>
  );
}
