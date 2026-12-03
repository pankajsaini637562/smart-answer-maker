CREATE OR REPLACE FUNCTION public.grant_referrer_credit_on_signup()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  -- Referral discounts are retired; recording a referrer no longer grants any credit.
  RETURN NEW;
END;
$$;
COMMENT ON TABLE public.referral_credits IS 'DEPRECATED: signup referral discounts retired; no new credits are granted.';