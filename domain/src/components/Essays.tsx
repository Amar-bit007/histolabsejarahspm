import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Save, Check } from "lucide-react";
import type { EssayQuestion } from "@/data/topics";
import { useTopicEssays, useSaveEssay } from "@/hooks/use-progress";
import { useAuth } from "@/hooks/use-auth";

export function Essays({ essays, topicId }: { essays: EssayQuestion[]; topicId: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const [showModel, setShowModel] = useState<Record<number, boolean>>({});
  const { user } = useAuth();
  const { data: savedAnswers } = useTopicEssays(topicId);
  const saveEssay = useSaveEssay(topicId);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [savedFlash, setSavedFlash] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (savedAnswers) {
      const obj: Record<number, string> = {};
      savedAnswers.forEach((v, k) => { obj[k] = v; });
      setDrafts((d) => ({ ...obj, ...d }));
    }
  }, [savedAnswers]);

  const handleSave = async (i: number) => {
    await saveEssay.mutateAsync({ essayIndex: i, answer: drafts[i] ?? "" });
    setSavedFlash((s) => ({ ...s, [i]: true }));
    setTimeout(() => setSavedFlash((s) => ({ ...s, [i]: false })), 1500);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {essays.map((e, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="chunky-card bg-card"
        >
          <button
            onClick={() => setOpen((o) => (o === i ? null : i))}
            className="flex w-full items-center justify-between gap-4 p-4 text-left"
          >
            <div className="flex items-start gap-3">
              <motion.span
                animate={{ rotate: open === i ? [0, -10, 10, 0] : 0 }}
                transition={{ duration: 0.5 }}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
              >
                {i + 1}
              </motion.span>
              <span className="font-semibold">{e.question}</span>
            </div>
            <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown className="h-5 w-5 shrink-0" />
            </motion.div>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden border-t-2 border-foreground/10"
              >
                <div className="space-y-4 p-4">
                  {user && (
                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <label className="text-xs font-bold uppercase tracking-widest text-primary">Jawapan Anda</label>
                        <button
                          onClick={() => handleSave(i)}
                          className="inline-flex items-center gap-1 rounded-full border-2 border-foreground/15 px-3 py-1 text-xs font-semibold hover:bg-muted"
                        >
                          {savedFlash[i] ? <><Check className="h-3 w-3" /> Disimpan</> : <><Save className="h-3 w-3" /> Simpan</>}
                        </button>
                      </div>
                      <textarea
                        value={drafts[i] ?? ""}
                        onChange={(ev) => setDrafts((d) => ({ ...d, [i]: ev.target.value }))}
                        rows={5}
                        placeholder="Tulis jawapan anda di sini..."
                        className="w-full rounded-lg border-2 border-foreground/15 bg-background p-3 text-sm focus:border-primary focus:outline-none"
                      />
                    </div>
                  )}
                  <div>
                    <button
                      onClick={() => setShowModel((s) => ({ ...s, [i]: !s[i] }))}
                      className="text-xs font-bold uppercase tracking-widest text-accent hover:underline"
                    >
                      {showModel[i] ? "Sembunyikan" : "Tunjukkan"} jawapan model
                    </button>
                    {showModel[i] && (
                      <p className="mt-2 text-sm leading-relaxed">{e.modelAnswer}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
