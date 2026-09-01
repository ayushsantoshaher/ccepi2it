import { hazardTone, type Product } from "@/data/products";
import { Beaker, CheckCircle2, Gauge, Leaf, ShieldAlert, Target } from "lucide-react";

export function HazardTag({ hazard }: { hazard: Product["hazard"] }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${hazardTone[hazard]}`}
    >
      <ShieldAlert className="size-3.5" />
      {hazard} hazard
    </span>
  );
}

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

export function ProductProfile({ product }: { product: Product }) {
  return (
    <article className="glass-strong rise-in overflow-hidden rounded-2xl">
      <div className="grid gap-0 md:grid-cols-[minmax(0,320px)_1fr]">
        <div className="relative aspect-square md:aspect-auto">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={768}
            height={768}
            className="size-full object-cover"
          />
          <span className="absolute top-4 left-4 rounded-full bg-card/85 px-3 py-1 text-xs font-medium backdrop-blur-md">
            {product.category}
          </span>
        </div>

        <div className="grid gap-6 p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2 className="text-2xl font-semibold">{product.name}</h2>
              <HazardTag hazard={product.hazard} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.chemicals.map((c) => (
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

          <Section icon={<Target className="size-4" />} title="Cause / purpose of use">
            {product.purpose}
          </Section>

          <Section icon={<CheckCircle2 className="size-4" />} title="Safe use & practical guidance">
            <ul className="grid gap-1.5">
              {product.safeUse.map((s) => (
                <li key={s} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  {s}
                </li>
              ))}
            </ul>
          </Section>

          <Section icon={<Gauge className="size-4" />} title="Measurable safe limit">
            <p className="rounded-xl border border-border bg-secondary/50 px-4 py-3 text-foreground">
              {product.limitLabel}
            </p>
          </Section>

          <Section icon={<ShieldAlert className="size-4" />} title="Safety precautions">
            <ul className="grid gap-2">
              {product.precautions.map((p) => (
                <li
                  key={p}
                  className="rounded-xl border border-caution/25 bg-caution/10 px-3 py-2 text-foreground"
                >
                  {p}
                </li>
              ))}
            </ul>
          </Section>

          <Section icon={<Leaf className="size-4" />} title="Safer natural alternative">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-secondary/40 p-4">
                <p className="text-xs tracking-wide text-muted-foreground uppercase">Conventional</p>
                <p className="mt-1 font-medium text-foreground">{product.name}</p>
                <dl className="mt-3 grid gap-1 text-xs">
                  <Row label="Toxicity" value={`${product.toxicity}/5`} />
                  <Row label="Eco impact" value={`${product.ecoImpact}/5`} />
                  <Row label="Cost / month" value={product.costPerMonth} />
                </dl>
              </div>
              <div className="rounded-xl border border-safe/30 bg-safe/10 p-4">
                <p className="text-xs tracking-wide text-safe uppercase">Eco-friendly swap</p>
                <p className="mt-1 font-medium text-foreground">{product.alternative.name}</p>
                <p className="mt-1.5 text-xs">{product.alternative.how}</p>
                <dl className="mt-3 grid gap-1 text-xs">
                  <Row label="Toxicity" value={`${product.alternative.toxicity}/5`} />
                  <Row label="Eco impact" value={`${product.alternative.ecoImpact}/5`} />
                  <Row label="Cost / month" value={product.alternative.costPerMonth} />
                </dl>
              </div>
            </div>
          </Section>
        </div>
      </div>
    </article>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-foreground">{value}</dd>
    </div>
  );
}
