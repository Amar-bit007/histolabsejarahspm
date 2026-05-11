import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Trophy, Sparkles } from "lucide-react";
import type { Topic } from "@/data/topics";
import { TopicIllustration } from "@/components/TopicIllustration";
import { BatikPattern } from "@/components/BatikPattern";
import { useAllProgress } from "@/hooks/use-progress";

export function TopicCard({ topic }: { topic: Topic }) {
  const { data: progress } = useAllProgress();
  const tp = progress?.topics.find((t) => t.topic_id === topic.id);
  const masteredCount = progress?.mastery.filter((m) => m.topic_id === topic.id).length ?? 0;
  const totalCards = topic.flashcards.length;
  const masteryPct = totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0;
  const visited = !!tp;
  const bestScore = tp?.quiz_best_score ?? null;
  const quizTotal = tp?.quiz_total ?? null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      whileHover={{ y: -6 }}
    >
      <Link
        to="/topik/$topicId"
        params={{ topicId: topic.id }}
        className="chunky-card group flex h-full flex-col overflow-hidden bg-card"
      >
        <div
          className="relative overflow-hidden p-5 text-primary-foreground"
          style={{ backgroundColor: `var(--${topic.colorVar})` }}
        >
          <BatikPattern color="#ffffff" opacity={0.14} size={48} />
          <div className="relative flex items-start justify-between gap-3">
            <div className="relative z-10">
              <span className="inline-block rounded-full border-2 border-foreground/20 bg-background/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                Tingkatan {topic.form}
              </span>
              <h3 className="mt-3 font-display text-2xl leading-tight">{topic.title}</h3>
            </div>
            <motion.div
              className="text-3xl drop-shadow-sm"
              whileHover={{ rotate: [0, -12, 12, -8, 0], scale: 1.2 }}
              transition={{ duration: 0.6 }}
            >
              {topic.emoji}
            </motion.div>
          </div>
          {visited && (
            <div className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-background/20 px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm">
              <CheckCircle2 className="h-3 w-3" /> Selesai
            </div>
          )}
          <div className="relative mt-3">
            <TopicIllustration topicId={topic.id} className="mx-auto h-28 w-auto" />
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
          <p className="text-sm text-muted-foreground">{topic.tagline}</p>

          {(bestScore !== null || masteredCount > 0) && (
            <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
              {bestScore !== null && quizTotal && (
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-amber-800">
                  <Trophy className="h-3 w-3" /> {bestScore}/{quizTotal}
                </span>
              )}
              {masteredCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-emerald-700">
                  <Sparkles className="h-3 w-3" /> {masteryPct}% kad
                </span>
              )}
            </div>
          )}

          <div className="flex items-center justify-between text-sm font-semibold text-foreground">
            <span className="flex flex-wrap gap-1.5 text-[11px]">
              <span className="rounded-md bg-muted px-2 py-0.5">Nota</span>
              <span className="rounded-md bg-muted px-2 py-0.5">Kuiz</span>
              <span className="rounded-md bg-muted px-2 py-0.5">Padanan</span>
            </span>
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
