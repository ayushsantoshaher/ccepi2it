import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Page, GlassCard } from "@/components/Page";
import { products } from "@/data/products";
import { AlertTriangle, CheckCircle2, Gauge, Leaf } from "lucide-react";

export const Route = createFileRoute("/calculator")({
  head: () => ({
    meta: [
      { title: "Chemical Risk Calculator | Safe Chemical Guide" },
      {
        name: "description",
        content:
          "Enter how much of a product you use each day and see your exposure measured against the recommended safe daily limit.",
      },
      { property: "og:title", content: "Interactive Chemical Risk Calculator" },
      {
        property: "og:description",
        content: "Compare your daily usage against recommended chemical exposure limits.",
      },
    ],
  }),
  component: Calculator,
});

function Calculator() {
  const [id, setId] = useState(products[0]!.id);
  const [amount, setAmount] = useState(1);
  const [frequency, setFrequency] = useState(2);

  const product = products.find((p) => p.id === id)!;

  const { total, pct, level } = useMemo(() => {
    const total = amount * frequency * product.unitMg;
    const pct = (total / product.dailyLimitMg) * 100;
    const level = pct > 100 ? "over" : pct > 75 ? "near" : "safe";
    return { total, pct, level } as const;
  }, [amount, frequency, product]);

  const tone =
    level === "over"
      ? { bar: "bg-danger", text: "text-danger", ring: "border-danger/30 bg-danger/10" }
      : level === "near"
        ? { bar: "bg-caution", text: "text-caution", ring: "border-caution/30 bg-caution/10" }
        : { bar: "bg-safe", text: "text-safe", ring: "border-safe/30 bg-safe/10" };

  return (
    <Page
      eyebrow="New tool"
      title="Interactive Chemical Risk Calculator"
      intro="Pick a product, set how much you use and how often, and watch your daily exposure move against the recommended safety limit."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <GlassCard className="grid gap-6">
          <label className="grid gap-2">
            <span className="text-sm font-medium">Product or chemical</span>
            <select
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="rounded-xl border border-border bg-card/70 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="flex items-center justify-between text-sm font-medium">
              Amount per use
              <span className="text-muted-foreground">
                {amount} × {product.unitName}
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="accent-primary"
            />
          </label>

          <label className="grid gap-2">
            <span className="flex items-center justify-between text-sm font-medium">
              Times per day
              <span className="text-muted-foreground">{frequency}×</span>
            </span>
            <input
              type="range"
              min={0}
              max={12}
              step={1}
              value={frequency}
              onChange={(e) => setFrequency(Number(e.target.value))}
              className="accent-primary"
            />
          </label>

          <p className="rounded-xl border border-border bg-secondary/50 px-4 py-3 text-xs text-muted-foreground">
            Recommended limit: {product.limitLabel}
          </p>
        </GlassCard>

        <div className="grid gap-6">
          <GlassCard>
            <div className="flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-base font-semibold">
                <Gauge className="size-4 text-primary" /> Daily exposure
              </h2>
              <span className={`text-2xl font-semibold ${tone.text}`}>{Math.round(pct)}%</span>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-secondary">
              <div
                className={`h-full rounded-full transition-all duration-500 ${tone.bar}`}
                style={{ width: `${Math.min(pct, 100)}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>
                {formatDose(total, product.unitName)} used today
              </span>
              <span>limit {formatDose(product.dailyLimitMg, product.unitName)}</span>
            </div>

            <div className={`mt-5 flex gap-3 rounded-xl border px-4 py-3 text-sm ${tone.ring}`}>
              {level === "over" ? (
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger" />
              ) : (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" />
              )}
              <p className="text-foreground">
                {level === "over"
                  ? `You are ${Math.round(pct - 100)}% above the recommended daily limit for ${product.chemicals[0]}. Reduce usage and consult a professional if this is routine.`
                  : level === "near"
                    ? `You are approaching the daily limit. Any extra source of ${product.chemicals[0]} today could push you over.`
                    : `This usage sits comfortably within the recommended daily limit.`}
              </p>
            </div>
          </GlassCard>

          <GlassCard>
            <h2 className="flex items-center gap-2 text-base font-semibold">
              <Leaf className="size-4 text-primary" /> Lower-risk swap
            </h2>
            <p className="mt-2 text-sm font-medium">{product.alternative.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{product.alternative.how}</p>
          </GlassCard>
        </div>
      </div>
    </Page>
  );
}

function formatDose(mg: number, unitName: string) {
  if (unitName.includes("ml")) return `${(mg / 1000).toFixed(1)} ml`;
  if (unitName.includes("spray")) return `${mg} sprays`;
  if (mg >= 1000) return `${(mg / 1000).toFixed(2)} g`;
  return `${Math.round(mg)} mg`;
}
