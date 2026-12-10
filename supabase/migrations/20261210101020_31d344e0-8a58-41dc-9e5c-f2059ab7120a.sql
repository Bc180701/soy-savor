ALTER TABLE public.restaurants RENAME TO restaurants_private;
REVOKE ALL ON TABLE public.restaurants_private FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.restaurants_private TO service_role;

CREATE OR REPLACE FUNCTION public.public_restaurant_records()
RETURNS SETOF public.restaurants_private LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
 SELECT r.id, r.name, r.address, r.city, r.postal_code, r.phone, r.email, r.is_active,
 coalesce(r.settings, '{}'::jsonb) - 'stripe_secret_key', r.created_at, r.updated_at, r.delivery_phone
 FROM public.restaurants_private r;
$$;
REVOKE ALL ON FUNCTION public.public_restaurant_records() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.public_restaurant_records() TO anon, authenticated, service_role;
CREATE VIEW public.restaurants WITH (security_invoker = true, security_barrier = true) AS SELECT * FROM public.public_restaurant_records();
GRANT SELECT ON public.restaurants TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.restaurants TO authenticated;
GRANT ALL ON public.restaurants TO service_role;

CREATE OR REPLACE FUNCTION public.write_public_restaurant()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF NOT public.is_admin(auth.uid()) THEN RAISE EXCEPTION 'Accès administrateur requis' USING ERRCODE = '42501'; END IF;
 IF TG_OP = 'UPDATE' THEN
  UPDATE public.restaurants_private r SET name = NEW.name, address = NEW.address, city = NEW.city, postal_code = NEW.postal_code,
   phone = NEW.phone, email = NEW.email, is_active = NEW.is_active, delivery_phone = NEW.delivery_phone,
   settings = (coalesce(NEW.settings, '{}'::jsonb) - 'stripe_secret_key') ||
     CASE WHEN r.settings ? 'stripe_secret_key' THEN jsonb_build_object('stripe_secret_key', r.settings->'stripe_secret_key') ELSE '{}'::jsonb END,
   updated_at = NEW.updated_at WHERE r.id = OLD.id;
  NEW.settings := coalesce(NEW.settings, '{}'::jsonb) - 'stripe_secret_key'; RETURN NEW;
 ELSIF TG_OP = 'INSERT' THEN
  INSERT INTO public.restaurants_private(id,name,address,city,postal_code,phone,email,is_active,settings,delivery_phone)
  VALUES(coalesce(NEW.id,gen_random_uuid()),NEW.name,NEW.address,NEW.city,NEW.postal_code,NEW.phone,NEW.email,coalesce(NEW.is_active,true),coalesce(NEW.settings,'{}'::jsonb)-'stripe_secret_key',NEW.delivery_phone)
  RETURNING id,created_at,updated_at INTO NEW.id,NEW.created_at,NEW.updated_at;
  NEW.settings := coalesce(NEW.settings,'{}'::jsonb)-'stripe_secret_key'; RETURN NEW;
 ELSIF TG_OP = 'DELETE' THEN
  DELETE FROM public.restaurants_private WHERE id=OLD.id; RETURN OLD;
 END IF;
 RETURN NULL;
END;
$$;
REVOKE ALL ON FUNCTION public.write_public_restaurant() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER write_public_restaurant INSTEAD OF INSERT OR UPDATE OR DELETE ON public.restaurants FOR EACH ROW EXECUTE FUNCTION public.write_public_restaurant();

CREATE OR REPLACE FUNCTION public.update_restaurant_settings(restaurant_id uuid,new_settings jsonb)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF NOT public.is_admin(auth.uid()) THEN RAISE EXCEPTION 'Accès administrateur requis' USING ERRCODE = '42501'; END IF;
 UPDATE public.restaurants_private r SET settings = (coalesce(new_settings,'{}'::jsonb)-'stripe_secret_key') ||
  CASE WHEN r.settings ? 'stripe_secret_key' THEN jsonb_build_object('stripe_secret_key',r.settings->'stripe_secret_key') ELSE '{}'::jsonb END,
  updated_at=now() WHERE r.id=restaurant_id;
END;
$$;
REVOKE ALL ON FUNCTION public.update_restaurant_settings(uuid,jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.update_restaurant_settings(uuid,jsonb) TO authenticated,service_role;

CREATE OR REPLACE FUNCTION public.audit_restaurant_settings()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF TG_OP='UPDATE' THEN
  INSERT INTO public.restaurant_settings_audit(restaurant_id,action_type,settings_before,settings_after,triggered_by)
  VALUES(NEW.id,'UPDATE',OLD.settings-'stripe_secret_key',NEW.settings-'stripe_secret_key','TRIGGER_UPDATE');
  RETURN NEW;
 END IF;
 RETURN NULL;
END;
$$;
UPDATE public.restaurant_settings_audit SET settings_before=settings_before-'stripe_secret_key',settings_after=settings_after-'stripe_secret_key'
WHERE settings_before ? 'stripe_secret_key' OR settings_after ? 'stripe_secret_key';