CREATE TABLE public.app_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  display_name text NOT NULL DEFAULT 'Student',
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text NOT NULL CHECK (char_length(btrim(comment)) BETWEEN 5 AND 500),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX app_reviews_created_at_idx ON public.app_reviews (created_at DESC);
GRANT SELECT ON public.app_reviews TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.app_reviews TO authenticated;
GRANT ALL ON public.app_reviews TO service_role;
ALTER TABLE public.app_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read reviews" ON public.app_reviews FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Students add own review" ON public.app_reviews FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Students edit own review" ON public.app_reviews FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Students delete own review" ON public.app_reviews FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);

CREATE OR REPLACE FUNCTION public.set_review_author()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _name text;
BEGIN
  SELECT NULLIF(btrim(split_part(display_name, ' ', 1)), '') INTO _name FROM public.profiles WHERE user_id = NEW.user_id;
  NEW.display_name := left(coalesce(_name, 'Student'), 40);
  NEW.comment := btrim(NEW.comment);
  NEW.created_at := CASE WHEN TG_OP = 'INSERT' THEN now() ELSE OLD.created_at END;
  NEW.updated_at := now();
  RETURN NEW;
END $$;
CREATE TRIGGER app_reviews_author BEFORE INSERT OR UPDATE ON public.app_reviews FOR EACH ROW EXECUTE FUNCTION public.set_review_author();