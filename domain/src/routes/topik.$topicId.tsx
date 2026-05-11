import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLogVisit } from "@/hooks/use-progress";
import { useAuth } from "@/hooks/use-auth";
import { ArrowLeft, BookText, Clock, Layers, ListChecks, Shuffle, FileQuestion } from "lucide-react";
import { getTopic, topics } from "@/data/topics";
import { SiteHeader } from "@/components/SiteHeader";
import { Timeline } from "@/components/Timeline";
import { Flashcards } from "@/components/Flashcards";
import { Quiz } from "@/components/Quiz";
import { Matching } from "@/components/Matching";
import { Essays } from "@/components/Essays";
import { TopicIllustration } from "@/components/TopicIllustration";
import { BatikPattern } from "@/components/BatikPattern";
import { KeyFacts } from "@/components/KeyFacts";
import { AnimatedScene } from "@/components/AnimatedScene";

export const Route = createFileRoute("/topik/$topicId")({
  loader: ({ params }) => {
    const topic = getTopic(params.topicId);
    if (!topic) throw notFound();
    return { topic };
  },
  head: ({ loaderData }) => {
    const t = loaderData?.topic;
    if (!t) return { meta: [{ title: "Topik tidak ditemui" }] };
    return {
      meta: [
        { title: `${t.title} — HistoLab` },
        { name: "description", content: t.intro.slice(0, 155) },
        { property: "og:title", content: `${t.title} — SPM Sejarah` },
        { property: "og:description", content: t.tagline },
      ],
    };
  },
  component: TopicPage,
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <h1 className="font-display text-4xl">Topik tidak ditemui</h1>
        <Link to="/" className="chunky-btn mt-4 inline-block bg-primary px-4 py-2 text-primary-foreground">Kembali</Link>
      </div>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="grid min-h-screen place-items-center p-6 text-center">
      <div>
        <h1 className="font-display text-2xl">Ralat memuatkan topik</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button onClick={reset} className="chunky-btn mt-4 bg-primary px-4 py-2 text-primary-foreground">Cuba lagi</button>
      </div>
    </div>
  ),
});

const TABS = [
  { id: "nota", label: "Nota", icon: BookText },
  { id: "garis-masa", label: "Garis Masa", icon: Clock },
  { id: "kad", label: "Kad Imbasan", icon: Layers },
  { id: "kuiz", label: "Kuiz", icon: ListChecks },
  { id: "padanan", label: "Padanan", icon: Shuffle },
  { id: "esei", label: "Soalan Esei", icon: FileQuestion },
] as const;

type TabId = (typeof TABS)[number]["id"];

function TopicPage() {
  const { topic } = Route.useLoaderData() as { topic: NonNullable<ReturnType<typeof getTopic>> };
  const [tab, setTab] = useState<TabId>("nota");
  const { user } = useAuth();
  const logVisit = useLogVisit();

  useEffect(() => {
    if (user) logVisit.mutate(topic.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, topic.id]);

  const idx = topics.findIndex((t) => t.id === topic.id);
  const next = topics[(idx + 1) % topics.length];

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <header
        className="relative overflow-hidden border-b-2 border-foreground/10 text-primary-foreground"
        style={{ backgroundColor: `var(--${topic.colorVar})` }}
      >
        <BatikPattern color="#ffffff" opacity={0.12} size={64} />
        <div className="relative mx-auto max-w-5xl px-4 py-10">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold opacity-90 hover:opacity-100">
            <ArrowLeft className="h-4 w-4" /> Semua topik
          </Link>
          <div className="mt-4 grid items-center gap-6 sm:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="inline-block rounded-full border-2 border-background/30 bg-background/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest">
                Tingkatan {topic.form}
              </span>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl">{topic.title}</h1>
              <p className="mt-2 max-w-2xl opacity-90">{topic.tagline}</p>
            </div>
            <div className="relative mx-auto w-full max-w-[260px] sm:max-w-none">
              <div className="chunky-card overflow-hidden bg-background/10 p-3 backdrop-blur-sm">
                <TopicIllustration topicId={topic.id} className="aspect-[5/4] w-full" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="sticky top-[65px] z-30 border-b-2 border-foreground/10 bg-background/90 backdrop-blur">
        <div className="mx-auto max-w-5xl overflow-x-auto px-2">
          <div className="flex gap-1 py-2">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition ${
                    active
                      ? "border-foreground bg-primary text-primary-foreground shadow-[0_3px_0_0_oklch(0.18_0.03_270)]"
                      : "border-transparent hover:bg-muted"
                  }`}
                >
                  <t.icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-10">
        {tab === "nota" && (
          <div className="mx-auto max-w-3xl space-y-6">
            <AnimatedScene topicId={topic.id} />
            <KeyFacts topic={topic} />
            <p className="rounded-xl border-l-4 border-primary bg-muted/50 p-4 text-lg leading-relaxed">{topic.intro}</p>
            <div className="mt-6 space-y-4">
              {topic.notes.map((n, i) => (
                <article key={i} className="chunky-card bg-card p-5">
                  <h3 className="font-display text-xl">{n.heading}</h3>
                  <p className="mt-2 leading-relaxed text-foreground/90">{n.body}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {tab === "garis-masa" && <Timeline key={topic.id} events={topic.timeline} />}
        {tab === "kad" && <Flashcards key={topic.id} cards={topic.flashcards} topicId={topic.id} />}
        {tab === "kuiz" && <Quiz key={topic.id} questions={topic.mcq} topicId={topic.id} />}
        {tab === "padanan" && <Matching key={topic.id} pairs={topic.matching.pairs} instruction={topic.matching.instruction} />}
        {tab === "esei" && <Essays key={topic.id} essays={topic.essays} topicId={topic.id} />}
      </main>

      <section className="border-t-2 border-foreground/10 bg-muted/30">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Topik seterusnya</div>
            <div className="font-display text-xl">{next.title}</div>
          </div>
          <Link
            to="/topik/$topicId"
            params={{ topicId: next.id }}
            className="chunky-btn bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Teruskan →
          </Link>
        </div>
      </section>
    </div>
  );
}
