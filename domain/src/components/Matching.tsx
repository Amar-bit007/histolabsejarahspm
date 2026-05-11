import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { CheckCircle2, RotateCcw } from "lucide-react";
import type { MatchPair } from "@/data/topics";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function Matching({ pairs, instruction }: { pairs: MatchPair[]; instruction: string }) {
  const [seed, setSeed] = useState(0);
  const rights = useMemo(() => shuffle(pairs.map((p) => p.right)), [pairs, seed]);
  const [matches, setMatches] = useState<Record<number, string>>({});
  const [dragging, setDragging] = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState<number | null>(null);

  const reset = () => { setMatches({}); setSeed((s) => s + 1); };

  const usedRights = new Set(Object.values(matches));
  const allDone = Object.keys(matches).length === pairs.length;
  const correctCount = pairs.reduce((c, p, i) => c + (matches[i] === p.right ? 1 : 0), 0);

  useEffect(() => {
    if (allDone && correctCount === pairs.length) {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
    }
  }, [allDone, correctCount, pairs.length]);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{instruction}</p>
        <button onClick={reset} className="flex items-center gap-1 text-sm hover:text-foreground">
          <RotateCcw className="h-3.5 w-3.5" /> Set semula
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-primary">Istilah</div>
          {pairs.map((p, i) => {
            const matched = matches[i];
            const correct = matched === p.right;
            return (
              <motion.div
                key={i}
                animate={wrongFlash === i ? { x: [0, -8, 8, -8, 8, 0] } : {}}
                transition={{ duration: 0.4 }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (!dragging) return;
                  const isCorrect = dragging === p.right;
                  setMatches((m) => {
                    const next = { ...m };
                    for (const k of Object.keys(next)) if (next[+k] === dragging) delete next[+k];
                    next[i] = dragging;
                    return next;
                  });
                  if (!isCorrect) {
                    setWrongFlash(i);
                    setTimeout(() => setWrongFlash(null), 450);
                  }
                  setDragging(null);
                }}
                className={`chunky-card flex items-center justify-between gap-3 bg-card p-3 transition-colors ${
                  matched ? (correct ? "border-emerald-600 bg-emerald-50" : "border-destructive") : ""
                }`}
              >
                <div className="font-semibold">{p.left}</div>
                <div className="min-h-9 min-w-[55%] rounded-md border-2 border-dashed border-border bg-muted/40 px-3 py-1.5 text-sm">
                  <AnimatePresence mode="wait">
                    {matched ? (
                      <motion.span
                        key={matched}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                        className="flex items-center justify-between gap-2"
                      >
                        <span>{matched}</span>
                        {correct && (
                          <motion.span initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 400 }}>
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          </motion.span>
                        )}
                      </motion.span>
                    ) : (
                      <span className="text-muted-foreground">Lepas di sini…</span>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-accent">Maksud</div>
          <div className="flex flex-wrap gap-2">
            {rights.map((r) => {
              const used = usedRights.has(r);
              return (
                <motion.div
                  key={r}
                  layout
                  whileHover={!used ? { scale: 1.05, rotate: -1 } : {}}
                  whileDrag={{ scale: 1.1, rotate: 3, zIndex: 50 }}
                  animate={{ opacity: used ? 0.3 : 1, scale: used ? 0.9 : 1 }}
                  draggable={!used}
                  onDragStart={() => setDragging(r)}
                  onDragEnd={() => setDragging(null)}
                  className={`chunky-card cursor-grab select-none bg-secondary px-3 py-2 text-sm active:cursor-grabbing ${
                    used ? "pointer-events-none" : ""
                  }`}
                >
                  {r}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="chunky-card mt-6 bg-card p-4 text-center"
          >
            <div className="font-display text-2xl">{correctCount} / {pairs.length} betul!</div>
            <div className="text-sm text-muted-foreground">
              {correctCount === pairs.length ? "Sempurna! Anda hebat 🎉" : "Cuba lagi yang salah dengan menyeret semula."}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
