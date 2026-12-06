CREATE OR REPLACE FUNCTION public.set_review_author()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _name text;
BEGIN
  SELECT NULLIF(btrim(split_part(display_name, ' ', 1)), '') INTO _name FROM public.profiles WHERE id = NEW.user_id;
  NEW.display_name := left(coalesce(_name, 'Student'), 40);
  NEW.comment := btrim(NEW.comment);
  NEW.created_at := CASE WHEN TG_OP = 'INSERT' THEN now() ELSE OLD.created_at END;
  NEW.updated_at := now();
  RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.set_review_author() FROM public, anon, authenticated;