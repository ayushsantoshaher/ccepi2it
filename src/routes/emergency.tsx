import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Page, GlassCard } from "@/components/Page";
import { Phone, Siren, Droplets, Eye, Wind, Utensils } from "lucide-react";

export const Route = createFileRoute("/emergency")({
  head: () => ({
    meta: [
      { title: "Emergency First-Aid for Chemical Exposure | Safe Chemical Guide" },
      {
        name: "description",
        content:
          "Step-by-step first response for skin contact, eye splash, inhalation and accidental ingestion of household chemicals, with helpline shortcuts.",
      },
      { property: "og:title", content: "Emergency First-Aid & First Response" },
      {
        property: "og:description",
        content: "Immediate steps for chemical burns, eye splash, fumes and ingestion.",
      },
    ],
  }),
  component: Emergency,
});

const scenarios = [
  {
    id: "skin",
    icon: Droplets,
    label: "Skin contact",
    steps: [
      "Remove contaminated clothing immediately — cut it off rather than pulling it over the head.",
      "Rinse the skin under cool running water for at least 20 minutes.",
      "Do not apply ointments, creams or neutralising chemicals.",
      "Cover loosely with a clean, non-fluffy dressing and seek medical care if the skin is blistered or the area is large.",
    ],
  },
  {
    id: "eye",
    icon: Eye,
    label: "Eye splash",
    steps: [
      "Rinse the open eye with clean lukewarm water for 20 minutes, from the inner corner outward.",
      "Remove contact lenses only after rinsing has started.",
      "Do not rub the eye or use eye drops.",
      "Go to an emergency department even if vision seems normal — take the product label with you.",
    ],
  },
  {
    id: "ingest",
    icon: Utensils,
    label: "Accidental ingestion",
    steps: [
      "Do NOT induce vomiting — corrosives burn twice on the way back up.",
      "Rinse the mouth and give small sips of water or milk unless the person is drowsy.",
      "Keep the person upright and awake; do not give anything if unconscious.",
      "Call the poison helpline immediately with the product name, strength and amount swallowed.",
    ],
  },
  {
    id: "inhale",
    icon: Wind,
    label: "Fume inhalation",
    steps: [
      "Move the person to fresh air at once; open all windows and doors.",
      "Do not re-enter a fume-filled room without protection.",
      "Loosen tight clothing and keep them sitting upright to ease breathing.",
      "If breathing is laboured, wheezy or has stopped, call emergency services and begin CPR if trained.",
    ],
  },
] as const;

const helplines = [
  { name: "Ambulance / Emergency", number: "112" },
  { name: "National Poison Information Centre (AIIMS)", number: "1800-116-117" },
  { name: "Fire & Hazmat", number: "101" },
  { name: "Campus Medical Room", number: "1075" },
];

function Emergency() {
  const [active, setActive] = useState<string>("skin");
  const current = scenarios.find((s) => s.id === active)!;

  return (
    <Page
      eyebrow="First response"
      title="Emergency First-Aid Guide"
      intro="Accidental exposure happens fast. Pick the situation, follow the steps in order, and call for help while first aid is underway."
    >
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-danger/30 bg-danger/10 px-5 py-4">
        <Siren className="mt-0.5 size-5 shrink-0 text-danger" />
        <p className="text-sm text-foreground">
          If the person is unconscious, struggling to breathe, or has swallowed a corrosive, call
          emergency services first — then start first aid.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {scenarios.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`glass flex items-center gap-3 rounded-2xl px-4 py-4 text-left transition-transform hover:-translate-y-0.5 ${
                active === s.id ? "ring-2 ring-primary" : ""
              }`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/12">
                <s.icon className="size-4 text-primary" />
              </span>
              <span className="text-sm font-medium">{s.label}</span>
            </button>
          ))}
        </div>

        <GlassCard>
          <h2 className="text-lg font-semibold">{current.label} — immediate steps</h2>
          <ol className="mt-4 grid gap-3">
            {current.steps.map((step, i) => (
              <li key={step} className="flex gap-3 rounded-xl bg-secondary/45 px-4 py-3 text-sm">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </GlassCard>
      </div>

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-semibold">Helpline shortcuts</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {helplines.map((h) => (
            <a
              key={h.number}
              href={`tel:${h.number.replace(/[^0-9]/g, "")}`}
              className="glass grid gap-1 rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
            >
              <Phone className="size-4 text-primary" />
              <span className="mt-1 text-sm font-semibold">{h.number}</span>
              <span className="text-xs text-muted-foreground">{h.name}</span>
            </a>
          ))}
        </div>
      </section>
    </Page>
  );
}
