ALTER TABLE public.promotion_codes
 ADD COLUMN discount_amount numeric,
 ADD COLUMN max_discount numeric,
 ADD COLUMN min_order numeric NOT NULL DEFAULT 0,
 ADD COLUMN restaurant_ids uuid[] NOT NULL DEFAULT '{}',
 ADD COLUMN applicable_days integer[] NOT NULL DEFAULT '{}',
 ADD COLUMN start_time time,
 ADD COLUMN end_time time,
 ADD COLUMN start_date date,
 ADD COLUMN end_date date,
 ADD COLUMN order_types text[] NOT NULL DEFAULT '{}',
 ADD COLUMN per_email_limit integer DEFAULT 1,
 ADD COLUMN first_order_only boolean NOT NULL DEFAULT false,
 ADD COLUMN verification_note text NOT NULL DEFAULT '';
CREATE OR REPLACE FUNCTION public.validate_promotion_code_settings() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 NEW.code := upper(trim(NEW.code));
 IF NEW.code = '' OR NEW.discount_percentage < 0 OR NEW.discount_percentage > 100 OR (NEW.discount_amount IS NULL AND NEW.discount_percentage < 1) OR NEW.discount_amount <= 0 OR NEW.min_order < 0 OR NEW.max_discount <= 0 OR NEW.usage_limit < 1 OR NEW.per_email_limit < 1 THEN
 RAISE EXCEPTION 'Réduction, minimum ou limite invalide'; END IF;
 IF (NEW.start_time IS NULL) <> (NEW.end_time IS NULL) OR NEW.start_time > NEW.end_time THEN RAISE EXCEPTION 'Renseignez une plage horaire valide'; END IF;
 IF NEW.start_date > NEW.end_date THEN RAISE EXCEPTION 'Période invalide'; END IF;
 IF NOT (NEW.applicable_days <@ ARRAY[0,1,2,3,4,5,6]) OR NOT (NEW.order_types <@ ARRAY['delivery','pickup','dine_in']) THEN RAISE EXCEPTION 'Jour ou mode de commande invalide'; END IF;
 IF NEW.code = 'BIENVENUE' THEN NEW.first_order_only := true; NEW.per_email_limit := 1; END IF;
 RETURN NEW;
END; $$;
CREATE TRIGGER validate_promotion_code_settings BEFORE INSERT OR UPDATE ON public.promotion_codes FOR EACH ROW EXECUTE FUNCTION public.validate_promotion_code_settings();
GRANT SELECT ON public.promotion_codes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.promotion_codes TO authenticated;
GRANT ALL ON public.promotion_codes TO service_role;