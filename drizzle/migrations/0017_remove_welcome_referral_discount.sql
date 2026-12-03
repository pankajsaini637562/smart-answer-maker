CREATE OR REPLACE FUNCTION public.enforce_purchase_insert_integrity()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _price int;
BEGIN
  NEW.status := 'pending'; NEW.approved_by := NULL; NEW.approved_at := NULL;
  NEW.receipt_no := NULL; NEW.admin_note := NULL;
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Must be signed in'; END IF;
  NEW.user_id := auth.uid();
  SELECT price_inr INTO _price FROM public.materials WHERE id = NEW.material_id;
  IF _price IS NULL THEN RAISE EXCEPTION 'Invalid material'; END IF;
  NEW.amount_inr := _price;
  -- Referral discounts are retired: a self-chosen referrer no longer lowers the price.
  NEW.referrer_user_id := NULL;
  NEW.discount_percent := 0;
  NEW.final_amount_inr := _price;
  RETURN NEW;
END;
$$;