CREATE OR REPLACE FUNCTION public.is_group_member(_group_id uuid, _user_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT EXISTS (SELECT 1 FROM public.group_members WHERE group_id = _group_id AND user_id = _user_id)
   AND (_user_id = auth.uid() OR EXISTS (SELECT 1 FROM public.group_members WHERE group_id = _group_id AND user_id = auth.uid()));
$$;

CREATE OR REPLACE FUNCTION public.cbt_is_eligible_core(_e cbt_exams, _uid uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
 SELECT EXISTS(SELECT 1 FROM public.cbt_students s WHERE s.user_id=_uid AND s.status='approved'
 AND (cardinality(_e.eligible_classes)=0 OR s.class=ANY(_e.eligible_classes))
 AND (cardinality(_e.eligible_streams)=0 OR s.stream=ANY(_e.eligible_streams))
 AND (cardinality(_e.eligible_institutes)=0 OR s.institute=ANY(_e.eligible_institutes))
 AND (cardinality(_e.eligible_batches)=0 OR s.batch=ANY(_e.eligible_batches))
 AND (NOT _e.assignment_only OR EXISTS(SELECT 1 FROM public.cbt_assignments a WHERE a.user_id=_uid AND a.exam_id=_e.id)))
$$;
REVOKE EXECUTE ON FUNCTION public.cbt_is_eligible_core(cbt_exams, uuid) FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION public.cbt_is_eligible(_e cbt_exams, _uid uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT (_uid = auth.uid() OR public.is_admin(auth.uid())) AND public.cbt_is_eligible_core(_e, _uid) $$;

CREATE OR REPLACE FUNCTION public.cbt_verify_card(_reference text)
 RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
 SELECT COALESCE((SELECT jsonb_build_object('valid',NOT c.revoked AND e.status='published' AND public.cbt_is_eligible_core(e,c.user_id),'reference',c.reference,'exam',c.snapshot->'exam'->>'title','version',c.version) FROM public.cbt_admit_cards c JOIN public.cbt_exams e ON e.id=c.exam_id WHERE c.reference=_reference),jsonb_build_object('valid',false))
$$;

CREATE OR REPLACE FUNCTION public.cbt_submit(_attempt uuid)
 RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE _uid uuid := public.cbt_require_user(); _st text; a public.cbt_attempts; e public.cbt_exams;
BEGIN
  SELECT * INTO a FROM public.cbt_attempts WHERE id = _attempt AND user_id = _uid;
  IF a.id IS NULL THEN RAISE EXCEPTION 'Attempt not found'; END IF;
  SELECT * INTO e FROM public.cbt_exams WHERE id = a.exam_id;
  IF a.status = 'in_progress' AND NOT public.cbt_is_eligible_core(e, _uid) THEN RAISE EXCEPTION 'Exam access withdrawn'; END IF;
  PERFORM public.cbt_finalize(_attempt, false);
  SELECT status INTO _st FROM public.cbt_attempts WHERE id = _attempt;
  RETURN _st;
END $$;

CREATE OR REPLACE FUNCTION public.cbt_get_paper(_attempt uuid)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE _uid uuid := public.cbt_require_user(); a public.cbt_attempts; e public.cbt_exams;
BEGIN
  SELECT * INTO a FROM public.cbt_attempts WHERE id = _attempt AND user_id = _uid;
  IF a.id IS NULL THEN RAISE EXCEPTION 'Attempt not found'; END IF;
  IF a.status = 'in_progress' AND now() > a.deadline + interval '30 seconds' THEN
    PERFORM public.cbt_finalize(a.id, true);
    SELECT * INTO a FROM public.cbt_attempts WHERE id = _attempt;
  END IF;
  SELECT * INTO e FROM public.cbt_exams WHERE id = a.exam_id;
  IF a.status <> 'in_progress' THEN
    RETURN jsonb_build_object('status', a.status, 'exam_id', e.id, 'title', e.title, 'server_now', now());
  END IF;
  IF e.status <> 'published' OR NOT public.cbt_is_eligible_core(e, _uid) THEN RAISE EXCEPTION 'Exam access withdrawn'; END IF;
  RETURN jsonb_build_object(
    'status', a.status, 'attempt_id', a.id, 'exam_id', e.id, 'title', e.title, 'started_at', a.started_at, 'deadline', a.deadline,
    'server_now', now(), 'allow_revisit', e.allow_revisit,
    'questions', COALESCE((SELECT jsonb_agg(jsonb_build_object('id', q.id, 'position', q.position, 'section', s.name,
        'text', q.text, 'image_url', q.image_url, 'options', q.options, 'multi', q.multi,
        'marks', COALESCE(q.marks, e.marks_correct), 'negative', COALESCE(q.negative, e.marks_wrong)) ORDER BY s.position NULLS FIRST, q.position)
      FROM public.cbt_questions q LEFT JOIN public.cbt_sections s ON s.id = q.section_id WHERE q.exam_id = e.id), '[]'::jsonb),
    'responses', COALESCE((SELECT jsonb_agg(jsonb_build_object('question_id', r.question_id, 'selected', r.selected, 'marked', r.marked))
      FROM public.cbt_responses r WHERE r.attempt_id = a.id), '[]'::jsonb));
END $function$;

CREATE OR REPLACE FUNCTION public.guard_course_counters()
 RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public'
AS $$
BEGIN
  IF current_user IN ('postgres','service_role','supabase_admin') THEN RETURN NEW; END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.rating_avg := 0; NEW.rating_count := 0; NEW.enrollment_count := 0;
  ELSE
    NEW.rating_avg := OLD.rating_avg; NEW.rating_count := OLD.rating_count; NEW.enrollment_count := OLD.enrollment_count;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS guard_course_counters ON public.courses;
CREATE TRIGGER guard_course_counters BEFORE INSERT OR UPDATE ON public.courses FOR EACH ROW EXECUTE FUNCTION public.guard_course_counters();

DROP POLICY IF EXISTS "Categories signed-in read" ON public.course_categories;
CREATE POLICY "Admins read categories" ON public.course_categories FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));