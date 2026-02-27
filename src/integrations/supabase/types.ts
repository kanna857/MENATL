export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          appointment_date: string
          appointment_type: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          doctor_name: string | null
          family_id: string | null
          for_member_id: string | null
          id: string
          is_completed: boolean | null
          location: string | null
          reminder_sent: boolean | null
          title: string
        }
        Insert: {
          appointment_date: string
          appointment_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          doctor_name?: string | null
          family_id?: string | null
          for_member_id?: string | null
          id?: string
          is_completed?: boolean | null
          location?: string | null
          reminder_sent?: boolean | null
          title: string
        }
        Update: {
          appointment_date?: string
          appointment_type?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          doctor_name?: string | null
          family_id?: string | null
          for_member_id?: string | null
          id?: string
          is_completed?: boolean | null
          location?: string | null
          reminder_sent?: boolean | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "family_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_for_member_id_fkey"
            columns: ["for_member_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      family_groups: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          name?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      family_members: {
        Row: {
          allergies: string[] | null
          created_at: string | null
          date_of_birth: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          family_id: string | null
          id: string
          is_child: boolean | null
          medical_conditions: string[] | null
          nickname: string | null
          role: string | null
          user_id: string | null
        }
        Insert: {
          allergies?: string[] | null
          created_at?: string | null
          date_of_birth?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          family_id?: string | null
          id?: string
          is_child?: boolean | null
          medical_conditions?: string[] | null
          nickname?: string | null
          role?: string | null
          user_id?: string | null
        }
        Update: {
          allergies?: string[] | null
          created_at?: string | null
          date_of_birth?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          family_id?: string | null
          id?: string
          is_child?: boolean | null
          medical_conditions?: string[] | null
          nickname?: string | null
          role?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "family_members_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "family_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      food_detections: {
        Row: {
          confidence_scores: Json
          created_at: string
          detected_foods: string[]
          id: string
          image_url: string
          nutrition_data: Json
          user_id: string | null
        }
        Insert: {
          confidence_scores?: Json
          created_at?: string
          detected_foods?: string[]
          id?: string
          image_url: string
          nutrition_data?: Json
          user_id?: string | null
        }
        Update: {
          confidence_scores?: Json
          created_at?: string
          detected_foods?: string[]
          id?: string
          image_url?: string
          nutrition_data?: Json
          user_id?: string | null
        }
        Relationships: []
      }
      health_tracking: {
        Row: {
          created_at: string | null
          family_id: string | null
          id: string
          member_id: string | null
          notes: string | null
          recorded_by: string | null
          tracking_date: string | null
          tracking_type: string
          value: Json | null
        }
        Insert: {
          created_at?: string | null
          family_id?: string | null
          id?: string
          member_id?: string | null
          notes?: string | null
          recorded_by?: string | null
          tracking_date?: string | null
          tracking_type: string
          value?: Json | null
        }
        Update: {
          created_at?: string | null
          family_id?: string | null
          id?: string
          member_id?: string | null
          notes?: string | null
          recorded_by?: string | null
          tracking_date?: string | null
          tracking_type?: string
          value?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "health_tracking_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "family_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "health_tracking_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      medication_reminders: {
        Row: {
          created_at: string | null
          created_by: string | null
          dosage: string | null
          end_date: string | null
          family_id: string | null
          for_member_id: string | null
          frequency: string | null
          id: string
          is_active: boolean | null
          medication_name: string
          notes: string | null
          start_date: string
          time_slots: string[] | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          dosage?: string | null
          end_date?: string | null
          family_id?: string | null
          for_member_id?: string | null
          frequency?: string | null
          id?: string
          is_active?: boolean | null
          medication_name: string
          notes?: string | null
          start_date: string
          time_slots?: string[] | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          dosage?: string | null
          end_date?: string | null
          family_id?: string | null
          for_member_id?: string | null
          frequency?: string | null
          id?: string
          is_active?: boolean | null
          medication_name?: string
          notes?: string | null
          start_date?: string
          time_slots?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "medication_reminders_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "family_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "medication_reminders_for_member_id_fkey"
            columns: ["for_member_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      medicine_catalog_diseases: {
        Row: {
          created_at: string
          disease_type: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          disease_type?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          disease_type?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      medicine_catalog_items: {
        Row: {
          brand_name: string
          created_at: string
          description: string | null
          disease_id: string
          dosage: string | null
          duration: string | null
          frequency: string | null
          generic_name: string | null
          id: string
          ordinal: number
          precautions: string | null
          region: string
          side_effects: string | null
        }
        Insert: {
          brand_name: string
          created_at?: string
          description?: string | null
          disease_id: string
          dosage?: string | null
          duration?: string | null
          frequency?: string | null
          generic_name?: string | null
          id?: string
          ordinal?: number
          precautions?: string | null
          region?: string
          side_effects?: string | null
        }
        Update: {
          brand_name?: string
          created_at?: string
          description?: string | null
          disease_id?: string
          dosage?: string | null
          duration?: string | null
          frequency?: string | null
          generic_name?: string | null
          id?: string
          ordinal?: number
          precautions?: string | null
          region?: string
          side_effects?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "medicine_catalog_items_disease_id_fkey"
            columns: ["disease_id"]
            isOneToOne: false
            referencedRelation: "medicine_catalog_diseases"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          role: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          role?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          role?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_family_appointments: {
        Args: { family_uuid: string }
        Returns: {
          appointment_date: string
          appointment_type: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          doctor_name: string | null
          family_id: string | null
          for_member_id: string | null
          id: string
          is_completed: boolean | null
          location: string | null
          reminder_sent: boolean | null
          title: string
        }[]
      }
      get_family_health_tracking: {
        Args: { family_uuid: string }
        Returns: {
          created_at: string | null
          family_id: string | null
          id: string
          member_id: string | null
          notes: string | null
          recorded_by: string | null
          tracking_date: string | null
          tracking_type: string
          value: Json | null
        }[]
      }
      get_family_medications: {
        Args: { family_uuid: string }
        Returns: {
          created_at: string | null
          created_by: string | null
          dosage: string | null
          end_date: string | null
          family_id: string | null
          for_member_id: string | null
          frequency: string | null
          id: string
          is_active: boolean | null
          medication_name: string
          notes: string | null
          start_date: string
          time_slots: string[] | null
        }[]
      }
      gtrgm_compress: {
        Args: { "": unknown }
        Returns: unknown
      }
      gtrgm_decompress: {
        Args: { "": unknown }
        Returns: unknown
      }
      gtrgm_in: {
        Args: { "": unknown }
        Returns: unknown
      }
      gtrgm_options: {
        Args: { "": unknown }
        Returns: undefined
      }
      gtrgm_out: {
        Args: { "": unknown }
        Returns: unknown
      }
      set_limit: {
        Args: { "": number }
        Returns: number
      }
      show_limit: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      show_trgm: {
        Args: { "": string }
        Returns: string[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
