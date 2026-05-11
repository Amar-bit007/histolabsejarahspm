import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw, Check } from "lucide-react";
import type { Flashcard } from "@/data/topics";
import { useTopicMastery, useToggleMastery } from "@/hooks/use-progress";
import { useAuth } from "@/hooks/use-auth";

export function Flashcards({ cards, topicId }: { cards: Flashcard[]; topicId: string }) {
  const { user } = useAuth();
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [dir, setDir] = useState(1);
  const card = cards[i];
  const { data: masteredSet } = useTopicMastery(topicId);
  const toggle = useToggleMastery(topicId);
  const isMastered = masteredSet?.has(i) ?? false;
  const masteredCount = masteredSet?.size ?? 0;

  const go = (d: number) => {
    setFlipped(false);
    setDir(d);
    setI((x) => (x + d + cards.length) % cards.length);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-3 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Kad {i + 1} / {cards.length}
          {user && masteredCount > 0 && (
            <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700">
              {masteredCount} dihafal
            </span>
          )}
        </span>
        <button onClick={() => { setI(0); setFlipped(false); }} className="flex items-center gap-1 hover:text-foreground">
          <RotateCcw className="h-3.5 w-3.5" /> Mula semula
        </button>
      </div>

      <div className="relative h-[280px] perspective-1000">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.button
            key={i}
            custom={dir}
            initial={{ x: dir * 80, opacity: 0, rotate: dir * 4 }}
            animate={{ x: 0, opacity: 1, rotate: 0 }}
            exit={{ x: -dir * 80, opacity: 0, rotate: -dir * 4 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={() => setFlipped((f) => !f)}
            className="absolute inset-0 preserve-3d"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="relative h-full w-full preserve-3d"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.55, ease: [0.4, 0.0, 0.2, 1] }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="chunky-card absolute inset-0 flex items-center justify-center bg-card p-8 text-center backface-hidden">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-primary">Istilah</div>
                  <div className="mt-3 font-display text-3xl">{card.term}</div>
                  <div className="mt-6 text-xs text-muted-foreground">Klik untuk lihat maksud</div>
                </div>
              </div>
              <div className="chunky-card absolute inset-0 flex items-center justify-center bg-secondary p-8 text-center backface-hidden rotate-y-180">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-accent">Maksud</div>
                  <div className="mt-3 text-lg">{card.definition}</div>
                </div>
              </div>
            </motion.div>
          </motion.button>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex justify-between gap-3">
        <motion.button whileTap={{ scale: 0.92 }} onClick={() => go(-1)} className="chunky-btn flex items-center gap-1 bg-card px-4 py-2 text-sm font-semibold">
          <ChevronLeft className="h-4 w-4" /> Sebelum
        </motion.button>
        {user && (
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => toggle.mutate({ cardIndex: i, mastered: !isMastered })}
            className={`chunky-btn flex items-center gap-1 px-4 py-2 text-sm font-semibold ${
              isMastered ? "bg-emerald-500 text-white" : "bg-card"
            }`}
          >
            <Check className="h-4 w-4" /> {isMastered ? "Sudah hafal" : "Tanda hafal"}
          </motion.button>
        )}
        <motion.button whileTap={{ scale: 0.92 }} onClick={() => go(1)} className="chunky-btn flex items-center gap-1 bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Seterusnya <ChevronRight className="h-4 w-4" />
        </motion.button>
      </div>

      <div className="mt-4 flex justify-center gap-1.5">
        {cards.map((_, idx) => (
          <motion.div
            key={idx}
            animate={{ scale: idx === i ? 1.3 : 1, opacity: idx === i ? 1 : 0.4 }}
            className={`h-1.5 w-6 rounded-full ${masteredSet?.has(idx) ? "bg-emerald-500" : "bg-primary"}`}
          />
        ))}
      </div>
    </div>
  );
}
