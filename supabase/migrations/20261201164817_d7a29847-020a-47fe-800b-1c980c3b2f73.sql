CREATE OR REPLACE FUNCTION public.get_promo_code_usage_counts() RETURNS TABLE(code text, uses bigint) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 IF NOT public.is_admin(auth.uid()) THEN RAISE EXCEPTION 'Accès administrateur requis'; END IF;
 RETURN QUERY SELECT upper(o.promo_code), count(*) FROM public.orders o WHERE o.payment_status = 'paid' AND o.promo_code IS NOT NULL GROUP BY upper(o.promo_code);
END; $$;
REVOKE ALL ON FUNCTION public.get_promo_code_usage_counts() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_promo_code_usage_counts() TO authenticated;