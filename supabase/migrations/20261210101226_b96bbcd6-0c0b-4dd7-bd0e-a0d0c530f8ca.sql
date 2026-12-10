ALTER VIEW public.restaurants RENAME TO restaurants_sanitized_legacy;
CREATE TABLE public.restaurants (LIKE public.restaurants_private INCLUDING DEFAULTS INCLUDING CONSTRAINTS INCLUDING INDEXES);
GRANT SELECT ON public.restaurants TO anon;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.restaurants TO authenticated;
GRANT ALL ON public.restaurants TO service_role;
ALTER TABLE public.restaurants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public restaurant information without secrets" ON public.restaurants FOR SELECT TO anon,authenticated USING (true);
CREATE POLICY "Administrators manage public restaurant settings" ON public.restaurants FOR ALL TO authenticated USING ((select public.is_admin(auth.uid()))) WITH CHECK ((select public.is_admin(auth.uid())));
INSERT INTO public.restaurants SELECT * FROM restaurant_projection.public_restaurant_records();

CREATE OR REPLACE FUNCTION public.strip_public_restaurant_secrets()
RETURNS trigger LANGUAGE plpgsql SET search_path='' AS $$
BEGIN NEW.settings:=coalesce(NEW.settings,'{}'::jsonb)-'stripe_secret_key'; RETURN NEW; END;
$$;
REVOKE ALL ON FUNCTION public.strip_public_restaurant_secrets() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER strip_public_restaurant_secrets BEFORE INSERT OR UPDATE ON public.restaurants FOR EACH ROW EXECUTE FUNCTION public.strip_public_restaurant_secrets();

CREATE OR REPLACE FUNCTION public.sync_restaurant_projection()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF pg_trigger_depth()>1 THEN RETURN coalesce(NEW,OLD); END IF;
 IF TG_TABLE_NAME='restaurants' THEN
  IF TG_OP='DELETE' THEN DELETE FROM public.restaurants_private WHERE id=OLD.id; RETURN OLD; END IF;
  INSERT INTO public.restaurants_private SELECT NEW.* ON CONFLICT(id) DO UPDATE SET
   name=EXCLUDED.name,address=EXCLUDED.address,city=EXCLUDED.city,postal_code=EXCLUDED.postal_code,
   phone=EXCLUDED.phone,email=EXCLUDED.email,is_active=EXCLUDED.is_active,delivery_phone=EXCLUDED.delivery_phone,
   updated_at=EXCLUDED.updated_at,
   settings=EXCLUDED.settings || CASE WHEN restaurants_private.settings ? 'stripe_secret_key' THEN jsonb_build_object('stripe_secret_key',restaurants_private.settings->'stripe_secret_key') ELSE '{}'::jsonb END;
 ELSE
  IF TG_OP='DELETE' THEN DELETE FROM public.restaurants WHERE id=OLD.id; RETURN OLD; END IF;
  INSERT INTO public.restaurants SELECT NEW.* ON CONFLICT(id) DO UPDATE SET
   name=EXCLUDED.name,address=EXCLUDED.address,city=EXCLUDED.city,postal_code=EXCLUDED.postal_code,
   phone=EXCLUDED.phone,email=EXCLUDED.email,is_active=EXCLUDED.is_active,delivery_phone=EXCLUDED.delivery_phone,
   updated_at=EXCLUDED.updated_at,settings=EXCLUDED.settings;
 END IF;
 RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.sync_restaurant_projection() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER sync_public_restaurant AFTER INSERT OR UPDATE OR DELETE ON public.restaurants FOR EACH ROW EXECUTE FUNCTION public.sync_restaurant_projection();
CREATE TRIGGER sync_private_restaurant AFTER INSERT OR UPDATE OR DELETE ON public.restaurants_private FOR EACH ROW EXECUTE FUNCTION public.sync_restaurant_projection();
DO $$ BEGIN
 IF EXISTS(SELECT 1 FROM pg_publication_tables WHERE pubname='supabase_realtime' AND schemaname='public' AND tablename='restaurants_private') THEN
  ALTER PUBLICATION supabase_realtime DROP TABLE public.restaurants_private;
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_publication_tables WHERE pubname='supabase_realtime' AND schemaname='public' AND tablename='restaurants') THEN
  ALTER PUBLICATION supabase_realtime ADD TABLE public.restaurants;
 END IF;
END $$;
COMMENT ON TABLE public.restaurants_private IS 'Existing private restaurant configuration; service-only access. Rotate Stripe keys into per-restaurant runtime secrets.';
COMMENT ON TABLE public.restaurants IS 'Public non-secret restaurant projection; synchronization never exposes private Stripe configuration.';