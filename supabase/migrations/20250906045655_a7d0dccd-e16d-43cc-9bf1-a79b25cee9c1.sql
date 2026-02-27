-- Restrict food_detections visibility to record owner and enforce secure inserts
-- 1) Drop insecure policies
DROP POLICY IF EXISTS "Users can view all food detections" ON public.food_detections;
DROP POLICY IF EXISTS "Users can insert food detections" ON public.food_detections;

-- 2) Create secure policies
CREATE POLICY "Users can view their own food detections"
ON public.food_detections
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own food detections"
ON public.food_detections
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- 3) Safety net: trigger to auto-assign user_id if missing
CREATE OR REPLACE FUNCTION public.set_food_detections_user_id()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.user_id IS NULL THEN
    NEW.user_id = auth.uid();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

DROP TRIGGER IF EXISTS set_food_detections_user_id_trigger ON public.food_detections;
CREATE TRIGGER set_food_detections_user_id_trigger
BEFORE INSERT ON public.food_detections
FOR EACH ROW
EXECUTE FUNCTION public.set_food_detections_user_id();

-- 4) Helpful index for query performance
CREATE INDEX IF NOT EXISTS idx_food_detections_user_id_created_at ON public.food_detections (user_id, created_at DESC);