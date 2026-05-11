import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { CheckCircle2, XCircle, Trophy, ChevronLeft, ChevronRight } from "lucide-react";
import type { MCQ } from "@/data/topics";
import { useSaveQuizScore } from "@/hooks/use-progress";
import { useAuth } from "@/hooks/use-auth";

const SET_SIZE = 5;

export function Quiz({ questions, topicId }: { questions: MCQ[]; topicId: string }) {
  const allQuestions = questions.slice(0, 30);
  const totalSets = Math.ceil(allQuestions.length / SET_SIZE);
  const { user } = useAuth();
  const saveScore = useSaveQuizScore();

  const [setIndex, setSetIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => allQuestions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const start = setIndex * SET_SIZE;
  const end = Math.min(start + SET_SIZE, allQuestions.length);
  const currentSet = allQuestions.slice(start, end);
  const currentAnswers = answers.slice(start, end);

  const score = answers.reduce<number>((s, a, i) => s + (a === allQuestions[i].answer ? 1 : 0), 0);
  const allAnswered = answers.every((a) => a !== null);
  const currentSetAnswered = currentAnswers.every((a) => a !== null);
  const pct = Math.round((score / allQuestions.length) * 100);
  const totalAnswered = answers.filter((a) => a !== null).length;

  useEffect(() => {
    if (submitted) {
      if (pct >= 80) confetti({ particleCount: 120, spread: 80, origin: { y: 0.3 } });
      if (user) saveScore.mutate({ topicId, score, total: allQuestions.length });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted]);

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ scale: 0.6, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="chunky-card bg-card p-6 text-center"
        >
          <motion.div initial={{ rotate: -20, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 260 }}>
            <Trophy className="mx-auto h-12 w-12 text-secondary" />
          </motion.div>
          <h3 className="mt-3 font-display text-3xl">
            Skor: <span className="inline-block">{score}</span> / {allQuestions.length}
          </h3>
          <p className="mt-1 text-muted-foreground">
            {pct}% — {pct >= 80 ? "Cemerlang! 🎉" : pct >= 50 ? "Bagus, terus berusaha!" : "Cuba lagi, anda boleh!"}
          </p>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              setAnswers(allQuestions.map(() => null));
              setSubmitted(false);
              setSetIndex(0);
            }}
            className="chunky-btn mt-5 bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
          >
            Cuba semula
          </motion.button>
        </motion.div>

        <div className="mt-6 space-y-4">
          {allQuestions.map((q, qi) => {
            const userAns = answers[qi];
            const correct = userAns === q.answer;
            return (
              <motion.div key={qi} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.02 * qi }} className="chunky-card bg-card p-4">
                <div className="flex items-start gap-2">
                  {correct ? (
                    <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-1 h-5 w-5 text-destructive" />
                  )}
                  <div className="flex-1">
                    <div className="font-semibold">{qi + 1}. {q.question}</div>
                    <div className="mt-1 text-sm">
                      Jawapan anda: <span className={correct ? "text-emerald-700" : "text-destructive"}>{userAns !== null ? q.options[userAns] : "—"}</span>
                    </div>
                    {!correct && <div className="text-sm">Jawapan betul: <span className="font-semibold">{q.options[q.answer]}</span></div>}
                    {q.explanation && <div className="mt-2 text-sm text-muted-foreground">💡 {q.explanation}</div>}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* progress + set selector */}
      <div className="chunky-card bg-card p-3">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span>Set {setIndex + 1} / {totalSets}</span>
          <span>{totalAnswered} / {allQuestions.length} dijawab</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={false}
            animate={{ width: `${(totalAnswered / allQuestions.length) * 100}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {Array.from({ length: totalSets }).map((_, i) => {
            const s = i * SET_SIZE;
            const e = Math.min(s + SET_SIZE, allQuestions.length);
            const setAnsweredCount = answers.slice(s, e).filter((a) => a !== null).length;
            const setComplete = setAnsweredCount === e - s;
            const active = i === setIndex;
            return (
              <button
                key={i}
                onClick={() => setSetIndex(i)}
                className={`grid h-8 w-8 place-items-center rounded-full border-2 text-xs font-bold transition ${
                  active
                    ? "border-foreground bg-primary text-primary-foreground"
                    : setComplete
                      ? "border-emerald-500 bg-emerald-100 text-emerald-700"
                      : "border-border bg-background hover:border-foreground/40"
                }`}
                aria-label={`Set ${i + 1}`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      {currentSet.map((q, i) => {
        const qi = start + i;
        return (
          <motion.div
            key={qi}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="chunky-card bg-card p-5"
          >
            <div className="font-semibold">{qi + 1}. {q.question}</div>
            <div className="mt-3 grid gap-2">
              {q.options.map((opt, oi) => {
                const selected = answers[qi] === oi;
                return (
                  <motion.button
                    key={oi}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setAnswers((a) => a.map((v, idx) => (idx === qi ? oi : v)))}
                    className={`rounded-lg border-2 px-4 py-2 text-left text-sm transition-colors ${
                      selected ? "border-primary bg-primary/10 font-semibold" : "border-border bg-background hover:border-foreground/30"
                    }`}
                  >
                    <span className={`mr-2 inline-grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${selected ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                      {String.fromCharCode(65 + oi)}
                    </span>
                    {opt}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        );
      })}

      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => setSetIndex((i) => Math.max(0, i - 1))}
          disabled={setIndex === 0}
          className="chunky-btn inline-flex items-center gap-1 bg-card px-4 py-2 text-sm font-semibold disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> Sebelum
        </button>

        {setIndex < totalSets - 1 ? (
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => setSetIndex((i) => Math.min(totalSets - 1, i + 1))}
            className={`chunky-btn inline-flex items-center gap-1 bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground ${currentSetAnswered ? "animate-pulse-ring" : ""}`}
          >
            Set seterusnya <ChevronRight className="h-4 w-4" />
          </motion.button>
        ) : (
          <motion.button
            whileHover={allAnswered ? { scale: 1.02 } : {}}
            whileTap={allAnswered ? { scale: 0.96 } : {}}
            onClick={() => setSubmitted(true)}
            disabled={!allAnswered}
            className={`chunky-btn bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50 ${allAnswered ? "animate-pulse-ring" : ""}`}
          >
            {allAnswered ? "Hantar Jawapan ✨" : "Sila jawab semua set"}
          </motion.button>
        )}
      </div>
    </div>
  );
}
