import { createFileRoute, Link } from "@tanstack/react-router";
import { topics } from "@/data/topics";
import { TopicCard } from "@/components/TopicCard";
import { SiteHeader } from "@/components/SiteHeader";
import { Sparkles, GraduationCap, Layers, Trophy } from "lucide-react";
import { BatikPattern } from "@/components/BatikPattern";
import { TopicIllustration } from "@/components/TopicIllustration";
import { AnimatedScene } from "@/components/AnimatedScene";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HistoLab — Belajar SPM Sejarah secara interaktif" },
      {
        name: "description",
        content:
          "Laman pembelajaran interaktif Sejarah SPM Tingkatan 4 & 5 dalam Bahasa Malaysia. Nota, garis masa, kad imbasan, kuiz dan latihan padanan.",
      },
      { property: "og:title", content: "HistoLab — SPM Sejarah Interaktif" },
      { property: "og:description", content: "Belajar Sejarah SPM dengan cara yang seronok dan interaktif." },
    ],
  }),
  component: Index,
});

function Index() {
  const f4 = topics.filter((t) => t.form === 4);
  const f5 = topics.filter((t) => t.form === 5);
  const [sceneIdx, setSceneIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSceneIdx((i) => (i + 1) % topics.length), 5000);
    return () => clearInterval(id);
  }, []);
  const featured = topics[sceneIdx];

  const quotes = [
    { text: "Bangsa yang lupa sejarahnya akan kehilangan jati dirinya.", author: "Tun Dr. Mahathir Mohamad" },
    { text: "Tak kenal maka tak cinta — kenali sejarah, cintai negara.", author: "Pepatah Melayu" },
    { text: "Sejarah adalah guru kehidupan yang paling jujur.", author: "Cicero" },
    { text: "Merdeka! Merdeka! Merdeka!", author: "Tunku Abdul Rahman, 1957" },
    { text: "Belajar daripada semalam, hidup untuk hari ini, berharap untuk esok.", author: "Albert Einstein" },
  ];
  const [quote, setQuote] = useState(quotes[0]);
  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    const id = setInterval(() => {
      setQuote((q) => {
        const others = quotes.filter((x) => x.text !== q.text);
        return others[Math.floor(Math.random() * others.length)];
      });
    }, 6000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <section className="relative overflow-hidden border-b-2 border-foreground/10">
        <BatikPattern color="currentColor" opacity={0.05} size={64} className="text-foreground" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-widest text-secondary-foreground shadow-[0_3px_0_0_oklch(0.18_0.03_270)]">
                <Sparkles className="h-3.5 w-3.5" /> SPM Sejarah · Bahasa Malaysia
              </span>
              <h1 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
                Belajar <span className="rounded-lg bg-primary px-2 text-primary-foreground">Sejarah</span>
                <br /> dengan cara seronok.
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Nota ringkas, garis masa interaktif, kad imbasan, kuiz aneka pilihan, latihan padanan dan soalan
                tahun lepas — semuanya untuk pelajar Tingkatan 4 & 5.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/topik/$topicId"
                  params={{ topicId: "kesultanan-melayu-melaka" }}
                  className="chunky-btn inline-flex items-center gap-2 bg-primary px-5 py-3 font-semibold text-primary-foreground"
                >
                  Mula belajar →
                </Link>
                <a
                  href="#topik"
                  className="chunky-btn inline-flex items-center gap-2 bg-card px-5 py-3 font-semibold"
                >
                  Lihat semua topik
                </a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
                {[
                  { icon: GraduationCap, label: "8 Topik" },
                  { icon: Layers, label: "6 Aktiviti" },
                  { icon: Trophy, label: "Skor Kuiz" },
                ].map((s) => (
                  <div key={s.label} className="chunky-card bg-card px-3 py-3 text-center">
                    <s.icon className="mx-auto h-5 w-5 text-primary" />
                    <div className="mt-1 text-xs font-semibold">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                className="chunky-card relative aspect-square w-full max-w-sm mx-auto overflow-hidden p-6"
                style={{ background: "var(--gradient-hero)" }}
              >
                <BatikPattern color="#ffffff" opacity={0.18} size={56} />
                <div className="relative grid h-full grid-rows-[auto_1fr_auto] gap-3 text-primary-foreground">
                  <div className="grid grid-cols-3 gap-2">
                    {(["kesultanan-melayu-melaka", "asean", "pbb"] as const).map((id, i) => (
                      <div
                        key={id}
                        className="chunky-card bg-background/15 p-1.5 backdrop-blur-sm"
                        style={{ transform: `rotate(${(i - 1) * 4}deg)` }}
                      >
                        <TopicIllustration topicId={id} className="aspect-square w-full" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-end">
                    <div className="w-full">
                      <div className="font-display text-2xl leading-tight sm:text-3xl">
                        "{quote.text}"
                      </div>
                      <div className="mt-3 text-sm opacity-90">— {quote.author}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b-2 border-foreground/10 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                Galeri Animasi
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">Lihat sejarah hidup di hadapan mata</h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                Setiap topik ada adegan animasi pendek — kapal Melaka belayar, bendera ASEAN berputar, globe PBB berpusing — supaya konsep mudah diingat.
              </p>
            </div>
            <div className="hidden gap-2 sm:flex">
              {topics.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setSceneIdx(i)}
                  aria-label={t.title}
                  className={`h-2.5 w-2.5 rounded-full border-2 border-foreground/30 transition ${i === sceneIdx ? "scale-125 bg-primary" : "bg-background"}`}
                />
              ))}
            </div>
          </div>
          <div className="grid items-center gap-6 md:grid-cols-[1.4fr_1fr]">
            <AnimatedScene topicId={featured.id} />
            <div className="chunky-card bg-card p-5">
              <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Tingkatan {featured.form} · sedang dimain
              </div>
              <h3 className="mt-2 font-display text-2xl">{featured.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{featured.tagline}</p>
              <Link
                to="/topik/$topicId"
                params={{ topicId: featured.id }}
                className="chunky-btn mt-4 inline-flex bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                Buka topik →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="topik" className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
              Tingkatan 4
            </span>
            <h2 className="mt-3 font-display text-4xl">Sejarah Awal & Kesultanan</h2>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {f4.map((t) => (
            <TopicCard key={t.id} topic={t} />
          ))}
        </div>

        <div className="mt-14 mb-6 flex items-end justify-between">
          <div>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
              Tingkatan 5
            </span>
            <h2 className="mt-3 font-display text-4xl">Pertubuhan Antarabangsa</h2>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {f5.map((t) => (
            <TopicCard key={t.id} topic={t} />
          ))}
        </div>
      </section>

      <section id="tentang" className="border-t-2 border-foreground/10 bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-3xl">Tentang HistoLab</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            HistoLab adalah platform pembelajaran interaktif yang direka khas untuk pelajar SPM. Setiap topik
            mengandungi nota ringkas, garis masa visual, kad imbasan untuk hafalan, kuiz aneka pilihan, latihan
            padanan secara seret-dan-lepas serta contoh soalan struktur lengkap dengan jawapan model.
          </p>
        </div>
      </section>

      <footer className="border-t-2 border-foreground/10 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} HistoLab · Dibina untuk pelajar SPM Malaysia
      </footer>
    </div>
  );
}
