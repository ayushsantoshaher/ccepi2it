import { createFileRoute, Link } from "@tanstack/react-router";
import { Page, GlassCard } from "@/components/Page";
import { CalendarDays, MessageCircle, Users, Sparkles } from "lucide-react";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community Hub | Safe Chemical & Product Guide" },
      {
        name: "description",
        content:
          "Awareness drives, campus demonstrations, contributor notes and shared findings from the Chemical Use in Daily Life programme.",
      },
      { property: "og:title", content: "Community Hub" },
      {
        property: "og:description",
        content: "Events, contributors and field notes from the chemical safety programme.",
      },
    ],
  }),
  component: Community,
});

const events = [
  {
    date: "12 Sep",
    title: "Kitchen chemistry demo",
    body: "Live swap session: bleach cleaner vs vinegar and baking soda, tested on the same tiles.",
  },
  {
    date: "26 Sep",
    title: "Label reading workshop",
    body: "Decoding E-numbers and INCI names on packaged food and cosmetics.",
  },
  {
    date: "09 Oct",
    title: "First-aid drill",
    body: "Hands-on practice for eye splash and skin contact response with the campus medical room.",
  },
];

const notes = [
  {
    author: "Ananya, B.Sc. Chemistry",
    text: "Surveyed 40 households — 27 stored bleach and an acid cleaner on the same shelf. Added a storage warning to the bleach profile.",
  },
  {
    author: "Rohit, Community Volunteer",
    text: "Most people underestimate paracetamol totals because cold medicines also contain it. The risk calculator makes this visible instantly.",
  },
  {
    author: "Meera, Environmental Science",
    text: "Triclosan hand wash rinse-off is our biggest local waterway contributor. Plain soap bars are the easiest win.",
  },
];

function Community() {
  return (
    <Page
      eyebrow="Community Hub"
      title="Built and reviewed together"
      intro="This registry is maintained by students and community volunteers running awareness drives on chemical use in daily life."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: Users, n: "126", l: "active contributors" },
          { icon: MessageCircle, n: "38", l: "reviewed submissions" },
          { icon: Sparkles, n: "9", l: "campus demonstrations" },
        ].map((s) => (
          <GlassCard key={s.l}>
            <s.icon className="size-5 text-primary" />
            <p className="mt-3 text-2xl font-semibold">{s.n}</p>
            <p className="text-xs text-muted-foreground">{s.l}</p>
          </GlassCard>
        ))}
      </div>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <CalendarDays className="size-4 text-primary" /> Upcoming sessions
          </h2>
          <div className="grid gap-3">
            {events.map((e) => (
              <GlassCard key={e.title} className="flex gap-4 p-5">
                <span className="grid h-fit rounded-xl bg-primary px-3 py-2 text-center text-xs font-semibold text-primary-foreground">
                  {e.date}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{e.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{e.body}</span>
                </span>
              </GlassCard>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold">
            <MessageCircle className="size-4 text-primary" /> Field notes
          </h2>
          <div className="grid gap-3">
            {notes.map((n) => (
              <GlassCard key={n.author} className="p-5">
                <p className="text-sm">{n.text}</p>
                <p className="mt-3 text-xs text-muted-foreground">— {n.author}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <GlassCard className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Have a product to add?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Submissions are reviewed by two contributors before they go live.
          </p>
        </div>
        <Link
          to="/add-product"
          className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Add a product
        </Link>
      </GlassCard>
    </Page>
  );
}
