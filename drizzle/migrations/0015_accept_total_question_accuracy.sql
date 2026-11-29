CREATE OR REPLACE FUNCTION public.validate_result_row()
 RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public'
AS $$
BEGIN
 IF NEW.total_questions < 0 OR NEW.total_questions > 500
    OR NEW.correct < 0 OR NEW.wrong < 0 OR NEW.unattempted < 0
    OR NEW.correct + NEW.wrong + NEW.unattempted <> NEW.total_questions
    OR NEW.max_score < 0 OR NEW.score > NEW.max_score
    OR NEW.time_spent < 0
    OR (
      abs(NEW.accuracy - CASE WHEN NEW.total_questions > 0 THEN NEW.correct*100.0/NEW.total_questions ELSE 0 END) > 1
      AND abs(NEW.accuracy - CASE WHEN NEW.correct+NEW.wrong > 0 THEN NEW.correct*100.0/(NEW.correct+NEW.wrong) ELSE 0 END) > 1
    )
    OR NOT EXISTS (SELECT 1 FROM public.attempts a WHERE a.id=NEW.attempt_id AND a.user_id=NEW.user_id AND a.sheet_id=NEW.sheet_id) THEN
   RAISE EXCEPTION 'Invalid result data';
 END IF;
 RETURN NEW;
END $$;