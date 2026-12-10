CREATE SCHEMA IF NOT EXISTS restaurant_projection;
REVOKE ALL ON SCHEMA restaurant_projection FROM PUBLIC;
GRANT USAGE ON SCHEMA restaurant_projection TO anon,authenticated,service_role;
ALTER FUNCTION public.public_restaurant_records() SET SCHEMA restaurant_projection;
DROP POLICY "Anyone can view restaurants" ON public.restaurants_private;
DROP POLICY "Admins can manage restaurants" ON public.restaurants_private;
COMMENT ON SCHEMA restaurant_projection IS 'Non-exposed static public restaurant projection; never expose this schema in PostgREST.';
COMMENT ON VIEW public.restaurants IS 'Compatibility API exposing restaurant details without private Stripe keys.';