
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import type { Tables } from "@/integrations/supabase/types";

type Profile = Tables<'profiles'>;
type FamilyGroup = Tables<'family_groups'>;
type FamilyMember = Tables<'family_members'>;
type MedicationReminder = Tables<'medication_reminders'>;
type Appointment = Tables<'appointments'>;
type HealthTracking = Tables<'health_tracking'>;

export function useFamilyData() {
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [familyGroups, setFamilyGroups] = useState<FamilyGroup[]>([]);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [medicationReminders, setMedicationReminders] = useState<MedicationReminder[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [healthTracking, setHealthTracking] = useState<HealthTracking[]>([]);
  const { toast } = useToast();

  // Fetch user profile
  const fetchProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  // Fetch family groups
  const fetchFamilyGroups = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('family_groups')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setFamilyGroups(data || []);
    } catch (error) {
      console.error('Error fetching family groups:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to fetch family groups",
      });
    } finally {
      setLoading(false);
    }
  };

  // Create family group
  const createFamilyGroup = async (name: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data: familyData, error: familyError } = await supabase
        .from('family_groups')
        .insert({
          name,
          created_by: user.id,
        })
        .select()
        .single();

      if (familyError) throw familyError;

      // Add creator as admin member
      const { error: memberError } = await supabase
        .from('family_members')
        .insert({
          family_id: familyData.id,
          user_id: user.id,
          role: 'admin',
          nickname: profile?.full_name || 'Me',
        });

      if (memberError) throw memberError;

      toast({
        title: "Family Group Created",
        description: `${name} has been created successfully`,
      });

      fetchFamilyGroups();
      return familyData;
    } catch (error) {
      console.error('Error creating family group:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to create family group",
      });
      return null;
    }
  };

  // Fetch family members for a specific family
  const fetchFamilyMembers = async (familyId: string) => {
    try {
      const { data, error } = await supabase
        .from('family_members')
        .select('*')
        .eq('family_id', familyId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setFamilyMembers(data || []);
    } catch (error) {
      console.error('Error fetching family members:', error);
    }
  };

  // Add family member
  const addFamilyMember = async (
    familyId: string,
    memberData: {
      nickname: string;
      date_of_birth?: string;
      is_child?: boolean;
      emergency_contact_name?: string;
      emergency_contact_phone?: string;
      medical_conditions?: string[];
      allergies?: string[];
    }
  ) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('family_members')
        .insert({
          family_id: familyId,
          user_id: user.id,
          role: memberData.is_child ? 'child' : 'member',
          ...memberData,
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Family Member Added",
        description: `${memberData.nickname} has been added to the family`,
      });

      fetchFamilyMembers(familyId);
      return data;
    } catch (error) {
      console.error('Error adding family member:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to add family member",
      });
      return null;
    }
  };

  // Create medication reminder
  const createMedicationReminder = async (
    familyId: string,
    memberId: string,
    reminderData: {
      medication_name: string;
      dosage?: string;
      frequency?: string;
      time_slots?: string[];
      start_date: string;
      end_date?: string;
      notes?: string;
    }
  ) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('medication_reminders')
        .insert({
          family_id: familyId,
          for_member_id: memberId,
          created_by: user.id,
          ...reminderData,
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Medication Reminder Created",
        description: `Reminder for ${reminderData.medication_name} has been set`,
      });

      return data;
    } catch (error) {
      console.error('Error creating medication reminder:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to create medication reminder",
      });
      return null;
    }
  };

  // Create appointment
  const createAppointment = async (
    familyId: string,
    memberId: string,
    appointmentData: {
      title: string;
      description?: string;
      appointment_date: string;
      location?: string;
      doctor_name?: string;
      appointment_type?: string;
    }
  ) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('appointments')
        .insert({
          family_id: familyId,
          for_member_id: memberId,
          created_by: user.id,
          ...appointmentData,
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Appointment Scheduled",
        description: `${appointmentData.title} has been scheduled`,
      });

      return data;
    } catch (error) {
      console.error('Error creating appointment:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to schedule appointment",
      });
      return null;
    }
  };

  // Create health tracking entry
  const createHealthTracking = async (
    familyId: string,
    memberId: string,
    trackingData: {
      tracking_type: string;
      value: any;
      notes?: string;
      tracking_date?: string;
    }
  ) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('health_tracking')
        .insert({
          family_id: familyId,
          member_id: memberId,
          recorded_by: user.id,
          ...trackingData,
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Health Data Recorded",
        description: "Health tracking entry has been saved",
      });

      return data;
    } catch (error) {
      console.error('Error creating health tracking:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to record health data",
      });
      return null;
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchFamilyGroups();
  }, []);

  return {
    loading,
    profile,
    familyGroups,
    familyMembers,
    medicationReminders,
    appointments,
    healthTracking,
    createFamilyGroup,
    fetchFamilyMembers,
    addFamilyMember,
    createMedicationReminder,
    createAppointment,
    createHealthTracking,
  };
}
