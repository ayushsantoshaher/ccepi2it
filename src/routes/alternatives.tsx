import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Page, GlassCard } from "@/components/Page";
import { products, type Product } from "@/data/products";
import { HazardTag } from "@/components/ProductProfile";
import { ArrowLeftRight, Leaf } from "lucide-react";

export const Route = createFileRoute("/alternatives")({
  head: () => ({
    meta: [
      { title: "Alternatives & Comparison Tool | Safe Chemical Guide" },
      {
        name: "description",
        content:
          "Compare any two everyday products side by side on toxicity, environmental impact, cost and precautions, and find safer natural alternatives.",
      },
      { property: "og:title", content: "Side-by-Side Chemical Comparison" },
      {
        property: "og:description",
        content: "Toxicity, eco impact, cost and precautions compared in one clean grid.",
      },
    ],
  }),
  component: Alternatives,
});

type Side = { kind: "product" | "alternative"; id: string };

function resolve(side: Side) {
  const p = products.find((x) => x.id === side.id)!;
  if (side.kind === "product") {
    return {
      title: p.name,
      subtitle: p.category,
      chemicals: p.chemicals.join(", "),
      toxicity: p.toxicity,
      eco: p.ecoImpact,
      cost: p.costPerMonth,
      hazard: p.hazard,
      precautions: p.precautions,
      image: p.image,
      note: p.purpose,
    };
  }
  return {
    title: p.alternative.name,
    subtitle: `Natural alternative to ${p.name}`,
    chemicals: "Naturally occurring compounds only",
    toxicity: p.alternative.toxicity,
    eco: p.alternative.ecoImpact,
    cost: p.alternative.costPerMonth,
    hazard: "Low" as Product["hazard"],
    precautions: ["Still keep out of eyes and away from small children.", "Label homemade mixes."],
    image: p.image,
    note: p.alternative.how,
  };
}

function Alternatives() {
  const [left, setLeft] = useState<Side>({ kind: "product", id: "bleach" });
  const [right, setRight] = useState<Side>({ kind: "alternative", id: "bleach" });

  const a = resolve(left);
  const b = resolve(right);

  return (
    <Page
      eyebrow="Comparison tool"
      title="Alternatives & Side-by-Side Comparison"
      intro="Pick any two products — conventional or natural — and see toxicity, environmental impact, cost and precautions in one grid."
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <Picker label="Option A" value={left} onChange={setLeft} />
        <div className="hidden sm:block">
          <span className="grid size-10 place-items-center rounded-full border border-border bg-card/70 backdrop-blur-md">
            <ArrowLeftRight className="size-4 text-primary" />
          </span>
        </div>
        <Picker label="Option B" value={right} onChange={setRight} />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {[a, b].map((s, i) => (
          <GlassCard key={i} className="grid gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">{s.subtitle}</p>
                <h2 className="text-lg font-semibold">{s.title}</h2>
              </div>
              <HazardTag hazard={s.hazard} />
            </div>
            <p className="text-sm text-muted-foreground">{s.note}</p>
            <dl className="grid gap-3">
              <Meter label="Toxicity level" value={s.toxicity} tone="danger" />
              <Meter label="Environmental impact" value={s.eco} tone="caution" />
              <div className="flex items-center justify-between text-sm">
                <dt className="text-muted-foreground">Cost per month</dt>
                <dd className="font-medium">{s.cost}</dd>
              </div>
              <div className="text-sm">
                <dt className="text-muted-foreground">Active chemicals</dt>
                <dd className="mt-1 font-medium">{s.chemicals}</dd>
              </div>
            </dl>
            <div>
              <p className="mb-2 text-sm font-medium">Safety precautions</p>
              <ul className="grid gap-1.5 text-sm text-muted-foreground">
                {s.precautions.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
          <Leaf className="size-4 text-primary" /> Every registry swap at a glance
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {products.map((p) => (
            <div key={p.id} className="glass grid gap-1 rounded-2xl p-4 text-sm">
              <p className="font-medium">{p.name}</p>
              <p className="text-muted-foreground">
                → <span className="font-medium text-safe">{p.alternative.name}</span> ·{" "}
                {p.alternative.how}
              </p>
            </div>
          ))}
        </div>
      </section>
    </Page>
  );
}

function Picker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Side;
  onChange: (s: Side) => void;
}) {
  return (
    <label className="glass grid gap-2 rounded-2xl p-4">
      <span className="text-xs tracking-wide text-muted-foreground uppercase">{label}</span>
      <select
        value={`${value.kind}:${value.id}`}
        onChange={(e) => {
          const [kind, id] = e.target.value.split(":");
          onChange({ kind: kind as Side["kind"], id: id! });
        }}
        className="rounded-xl border border-border bg-card/70 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
      >
        <optgroup label="Conventional products">
          {products.map((p) => (
            <option key={p.id} value={`product:${p.id}`}>
              {p.name}
            </option>
          ))}
        </optgroup>
        <optgroup label="Natural alternatives">
          {products.map((p) => (
            <option key={p.id} value={`alternative:${p.id}`}>
              {p.alternative.name}
            </option>
          ))}
        </optgroup>
      </select>
    </label>
  );
}

function Meter({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "danger" | "caution";
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value}/5</span>
      </div>
      <div className="mt-1.5 flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={`h-2 flex-1 rounded-full ${
              i <= value ? (tone === "danger" ? "bg-danger/70" : "bg-caution/70") : "bg-secondary"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
