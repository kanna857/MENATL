
-- Fix Function Search Path Mutable warnings by setting search_path for all functions
-- This prevents potential security issues with schema resolution

-- Update handle_new_user function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
LANGUAGE plpgsql 
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$function$;

-- Update get_family_medications function
CREATE OR REPLACE FUNCTION public.get_family_medications(family_uuid uuid)
RETURNS SETOF medication_reminders
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  RETURN QUERY 
  SELECT * FROM medication_reminders 
  WHERE family_id = family_uuid;
END;
$function$;

-- Update get_family_appointments function
CREATE OR REPLACE FUNCTION public.get_family_appointments(family_uuid uuid)
RETURNS SETOF appointments
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  RETURN QUERY 
  SELECT * FROM appointments 
  WHERE family_id = family_uuid;
END;
$function$;

-- Update get_family_health_tracking function
CREATE OR REPLACE FUNCTION public.get_family_health_tracking(family_uuid uuid)
RETURNS SETOF health_tracking
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  RETURN QUERY 
  SELECT * FROM health_tracking 
  WHERE family_id = family_uuid;
END;
$function$;
