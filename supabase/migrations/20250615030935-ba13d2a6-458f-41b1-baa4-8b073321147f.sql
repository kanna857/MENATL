
-- Create the food_detections table
CREATE TABLE public.food_detections (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users,
  image_url TEXT NOT NULL,
  detected_foods TEXT[] NOT NULL DEFAULT '{}',
  nutrition_data JSONB NOT NULL DEFAULT '{}',
  confidence_scores JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.food_detections ENABLE ROW LEVEL SECURITY;

-- Create policies for RLS
CREATE POLICY "Users can view all food detections" 
  ON public.food_detections 
  FOR SELECT 
  USING (true);

CREATE POLICY "Users can insert food detections" 
  ON public.food_detections 
  FOR INSERT 
  WITH CHECK (true);

-- Enable realtime for the table
ALTER TABLE public.food_detections REPLICA IDENTITY FULL;

-- Add table to realtime publication
ALTER PUBLICATION supabase_realtime ADD TABLE public.food_detections;
