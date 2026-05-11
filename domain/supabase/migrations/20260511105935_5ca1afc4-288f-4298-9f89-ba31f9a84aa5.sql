-- Topic-level progress (visit + best quiz)
CREATE TABLE public.topic_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL,
  visited_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  quiz_best_score INTEGER,
  quiz_total INTEGER,
  quiz_completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, topic_id)
);

ALTER TABLE public.topic_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own topic progress: select" ON public.topic_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Own topic progress: insert" ON public.topic_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Own topic progress: update" ON public.topic_progress FOR UPDATE USING (auth.uid() = user_id);

CREATE TRIGGER update_topic_progress_updated_at
  BEFORE UPDATE ON public.topic_progress
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Flashcard mastery
CREATE TABLE public.flashcard_mastery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL,
  card_index INTEGER NOT NULL,
  mastered_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, topic_id, card_index)
);

ALTER TABLE public.flashcard_mastery ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own mastery: select" ON public.flashcard_mastery FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Own mastery: insert" ON public.flashcard_mastery FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Own mastery: delete" ON public.flashcard_mastery FOR DELETE USING (auth.uid() = user_id);

CREATE INDEX flashcard_mastery_user_topic_idx ON public.flashcard_mastery (user_id, topic_id);

-- Essay answers
CREATE TABLE public.essay_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL,
  essay_index INTEGER NOT NULL,
  answer TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, topic_id, essay_index)
);

ALTER TABLE public.essay_answers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own essays: select" ON public.essay_answers FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Own essays: insert" ON public.essay_answers FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Own essays: update" ON public.essay_answers FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Own essays: delete" ON public.essay_answers FOR DELETE USING (auth.uid() = user_id);

CREATE TRIGGER update_essay_answers_updated_at
  BEFORE UPDATE ON public.essay_answers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX essay_answers_user_topic_idx ON public.essay_answers (user_id, topic_id);
