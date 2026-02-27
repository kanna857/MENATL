
-- Create user profiles table
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'member',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create family groups table
CREATE TABLE public.family_groups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  created_by UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create family members table (junction table)
CREATE TABLE public.family_members (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  family_id UUID REFERENCES public.family_groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member', -- admin, parent, child, member
  nickname TEXT,
  date_of_birth DATE,
  is_child BOOLEAN DEFAULT FALSE,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  medical_conditions TEXT[],
  allergies TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(family_id, user_id)
);

-- Create medication reminders table
CREATE TABLE public.medication_reminders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  family_id UUID REFERENCES public.family_groups(id) ON DELETE CASCADE,
  for_member_id UUID REFERENCES public.family_members(id) ON DELETE CASCADE,
  created_by UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  medication_name TEXT NOT NULL,
  dosage TEXT,
  frequency TEXT, -- daily, twice_daily, weekly, etc.
  time_slots TIME[],
  start_date DATE NOT NULL,
  end_date DATE,
  notes TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create appointments table
CREATE TABLE public.appointments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  family_id UUID REFERENCES public.family_groups(id) ON DELETE CASCADE,
  for_member_id UUID REFERENCES public.family_members(id) ON DELETE CASCADE,
  created_by UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  appointment_date TIMESTAMP WITH TIME ZONE NOT NULL,
  location TEXT,
  doctor_name TEXT,
  appointment_type TEXT, -- checkup, vaccination, emergency, etc.
  is_completed BOOLEAN DEFAULT FALSE,
  reminder_sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create health tracking entries for child-friendly features
CREATE TABLE public.health_tracking (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  family_id UUID REFERENCES public.family_groups(id) ON DELETE CASCADE,
  member_id UUID REFERENCES public.family_members(id) ON DELETE CASCADE,
  recorded_by UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  tracking_type TEXT NOT NULL, -- mood, symptoms, growth, activity
  value JSONB, -- flexible data structure for different tracking types
  notes TEXT,
  tracking_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.family_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medication_reminders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.health_tracking ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Users can view and edit their own profile" ON public.profiles
  FOR ALL USING (auth.uid() = id);

-- RLS Policies for family groups
CREATE POLICY "Family members can view their family groups" ON public.family_groups
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create family groups" ON public.family_groups
  FOR INSERT WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Family admins can update family groups" ON public.family_groups
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = id AND user_id = auth.uid() AND role IN ('admin', 'parent')
    )
  );

-- RLS Policies for family members
CREATE POLICY "Family members can view family member data" ON public.family_members
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.family_members fm 
      WHERE fm.family_id = family_id AND fm.user_id = auth.uid()
    )
  );

CREATE POLICY "Family admins can manage family members" ON public.family_members
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = family_members.family_id AND user_id = auth.uid() AND role IN ('admin', 'parent')
    )
  );

-- RLS Policies for medication reminders
CREATE POLICY "Family members can view medication reminders" ON public.medication_reminders
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = medication_reminders.family_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Family members can create medication reminders" ON public.medication_reminders
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = medication_reminders.family_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Family admins can manage medication reminders" ON public.medication_reminders
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = medication_reminders.family_id AND user_id = auth.uid() AND role IN ('admin', 'parent')
    )
  );

-- RLS Policies for appointments
CREATE POLICY "Family members can view appointments" ON public.appointments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = appointments.family_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Family members can create appointments" ON public.appointments
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = appointments.family_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Family admins can manage appointments" ON public.appointments
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = appointments.family_id AND user_id = auth.uid() AND role IN ('admin', 'parent')
    )
  );

-- RLS Policies for health tracking
CREATE POLICY "Family members can view health tracking" ON public.health_tracking
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = health_tracking.family_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Family members can create health tracking entries" ON public.health_tracking
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.family_members 
      WHERE family_id = health_tracking.family_id AND user_id = auth.uid()
    )
  );

-- Create function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile when user signs up
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
