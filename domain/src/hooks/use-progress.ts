import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

export interface TopicProgress {
  topic_id: string;
  visited_at: string;
  quiz_best_score: number | null;
  quiz_total: number | null;
}

export interface MasteryRow {
  topic_id: string;
  card_index: number;
}

export interface EssayAnswerRow {
  topic_id: string;
  essay_index: number;
  answer: string;
}

export function useAllProgress() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["progress", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [tp, fm] = await Promise.all([
        supabase.from("topic_progress").select("topic_id, visited_at, quiz_best_score, quiz_total"),
        supabase.from("flashcard_mastery").select("topic_id, card_index"),
      ]);
      return {
        topics: (tp.data ?? []) as TopicProgress[],
        mastery: (fm.data ?? []) as MasteryRow[],
      };
    },
  });
}

export function useTopicMastery(topicId: string) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["mastery", user?.id, topicId],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("flashcard_mastery")
        .select("card_index")
        .eq("topic_id", topicId);
      return new Set((data ?? []).map((r) => r.card_index as number));
    },
  });
}

export function useTopicEssays(topicId: string) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["essays", user?.id, topicId],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("essay_answers")
        .select("essay_index, answer")
        .eq("topic_id", topicId);
      const map = new Map<number, string>();
      (data ?? []).forEach((r) => map.set(r.essay_index as number, (r.answer as string) ?? ""));
      return map;
    },
  });
}

export function useLogVisit() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (topicId: string) => {
      if (!user) return;
      await supabase.from("topic_progress").upsert(
        { user_id: user.id, topic_id: topicId, visited_at: new Date().toISOString() },
        { onConflict: "user_id,topic_id" }
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["progress", user?.id] }),
  });
}

export function useSaveQuizScore() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ topicId, score, total }: { topicId: string; score: number; total: number }) => {
      if (!user) return;
      // Read current best
      const { data: existing } = await supabase
        .from("topic_progress")
        .select("quiz_best_score")
        .eq("topic_id", topicId)
        .maybeSingle();
      const currentBest = existing?.quiz_best_score ?? -1;
      const newBest = Math.max(currentBest, score);
      await supabase.from("topic_progress").upsert(
        {
          user_id: user.id,
          topic_id: topicId,
          quiz_best_score: newBest,
          quiz_total: total,
          quiz_completed_at: new Date().toISOString(),
        },
        { onConflict: "user_id,topic_id" }
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["progress", user?.id] }),
  });
}

export function useToggleMastery(topicId: string) {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ cardIndex, mastered }: { cardIndex: number; mastered: boolean }) => {
      if (!user) return;
      if (mastered) {
        await supabase
          .from("flashcard_mastery")
          .upsert(
            { user_id: user.id, topic_id: topicId, card_index: cardIndex },
            { onConflict: "user_id,topic_id,card_index" }
          );
      } else {
        await supabase
          .from("flashcard_mastery")
          .delete()
          .eq("topic_id", topicId)
          .eq("card_index", cardIndex);
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["mastery", user?.id, topicId] });
      qc.invalidateQueries({ queryKey: ["progress", user?.id] });
    },
  });
}

export function useSaveEssay(topicId: string) {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ essayIndex, answer }: { essayIndex: number; answer: string }) => {
      if (!user) return;
      await supabase.from("essay_answers").upsert(
        { user_id: user.id, topic_id: topicId, essay_index: essayIndex, answer },
        { onConflict: "user_id,topic_id,essay_index" }
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["essays", user?.id, topicId] }),
  });
}
