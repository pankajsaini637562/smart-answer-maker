DROP POLICY IF EXISTS "Anyone can read reviews" ON public.app_reviews;
CREATE POLICY "Students read own review" ON public.app_reviews FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);

CREATE OR REPLACE FUNCTION public.get_public_reviews(_limit integer DEFAULT 20)
RETURNS TABLE(id uuid, display_name text, rating smallint, comment text, created_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public' AS $$
  SELECT r.id, r.display_name, r.rating, r.comment, r.created_at FROM public.app_reviews r
  ORDER BY r.created_at DESC LIMIT GREATEST(1, LEAST(_limit, 100));
$$;
GRANT EXECUTE ON FUNCTION public.get_public_reviews(integer) TO anon, authenticated;

DROP POLICY IF EXISTS "Admins manage assignments" ON public.cbt_assignments;
CREATE POLICY "Admins manage assignments" ON public.cbt_assignments FOR ALL TO authenticated
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()) AND user_id <> auth.uid());

CREATE OR REPLACE FUNCTION public.cbt_review_student(_user uuid, _status text, _note text, _batch text DEFAULT NULL::text)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
 IF NOT public.is_admin(auth.uid()) THEN RAISE EXCEPTION 'Admins only'; END IF;
 IF _user = auth.uid() THEN RAISE EXCEPTION 'You cannot review your own registration'; END IF;
 IF _status NOT IN ('pending','approved','rejected','suspended') THEN RAISE EXCEPTION 'Invalid status'; END IF;
 UPDATE public.cbt_students SET status=_status,admin_note=_note, batch=COALESCE(NULLIF(trim(_batch),''),batch),reviewed_by=auth.uid(),reviewed_at=now() WHERE user_id=_user;
 IF NOT FOUND THEN RAISE EXCEPTION 'Student not found'; END IF;
 INSERT INTO public.cbt_notifications(user_id,title,body) VALUES(_user,'Registration '||_status,COALESCE(_note,''));
 INSERT INTO public.cbt_audit_events(user_id,event,details) VALUES(auth.uid(),'student_'||_status,jsonb_build_object('student_id',_user));
END $function$;

DROP POLICY IF EXISTS "CBT images read by attempt owners" ON storage.objects;
CREATE POLICY "CBT images read by attempt owners" ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'cbt-images' AND EXISTS (
  SELECT 1 FROM public.cbt_attempts a JOIN public.cbt_exams e ON e.id = a.exam_id
  WHERE a.user_id = auth.uid() AND a.exam_id::text = (storage.foldername(objects.name))[1]
    AND public.cbt_is_eligible(e, auth.uid())));