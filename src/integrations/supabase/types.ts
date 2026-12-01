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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      discount_codes: {
        Row: {
          code: string
          created_at: string
          discount_type: string
          discount_value: number
          ends_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          plan_ids: string[]
          starts_at: string | null
          updated_at: string
          used_count: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          discount_type?: string
          discount_value?: number
          ends_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          plan_ids?: string[]
          starts_at?: string | null
          updated_at?: string
          used_count?: number
        }
        Update: {
          code?: string
          created_at?: string
          discount_type?: string
          discount_value?: number
          ends_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          plan_ids?: string[]
          starts_at?: string | null
          updated_at?: string
          used_count?: number
        }
        Relationships: []
      }
      email_verification_codes: {
        Row: {
          code: string
          created_at: string
          email: string
          expires_at: string
          id: string
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          verified?: boolean
        }
        Update: {
          code?: string
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          verified?: boolean
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          id: string
          recipe_data: NonNullable<Json>
          recipe_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          recipe_data: NonNullable<Json>
          recipe_name: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          recipe_data?: NonNullable<Json>
          recipe_name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          authority: string | null
          card_pan: string | null
          created_at: string
          currency: string
          duration_days: number
          id: string
          paid_at: string | null
          plan_id: string
          provider: string
          ref_id: string | null
          return_origin: string | null
          status: string
          subscription_id: string | null
          updated_at: string
          user_id: string
          verify_code: number | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          authority?: string | null
          card_pan?: string | null
          created_at?: string
          currency: string
          duration_days: number
          id?: string
          paid_at?: string | null
          plan_id: string
          provider?: string
          ref_id?: string | null
          return_origin?: string | null
          status?: string
          subscription_id?: string | null
          updated_at?: string
          user_id: string
          verify_code?: number | null
        }
        Update: {
          amount?: number
          authority?: string | null
          card_pan?: string | null
          created_at?: string
          currency?: string
          duration_days?: number
          id?: string
          paid_at?: string | null
          plan_id?: string
          provider?: string
          ref_id?: string | null
          return_origin?: string | null
          status?: string
          subscription_id?: string | null
          updated_at?: string
          user_id?: string
          verify_code?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      plans: {
        Row: {
          ai_limit: number | null
          created_at: string
          currency: string
          description: string | null
          description_en: string | null
          duration_days: number
          features: NonNullable<Json>
          id: string
          is_active: boolean
          name: string
          name_en: string | null
          payment_link: string | null
          price: number
          request_limit: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_limit?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          description_en?: string | null
          duration_days?: number
          features?: NonNullable<Json>
          id?: string
          is_active?: boolean
          name: string
          name_en?: string | null
          payment_link?: string | null
          price?: number
          request_limit?: number | null
          updated_at?: string
        }
        Update: {
          ai_limit?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          description_en?: string | null
          duration_days?: number
          features?: NonNullable<Json>
          id?: string
          is_active?: boolean
          name?: string
          name_en?: string | null
          payment_link?: string | null
          price?: number
          request_limit?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          first_name: string | null
          id: string
          is_active: boolean
          last_name: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          first_name?: string | null
          id: string
          is_active?: boolean
          last_name?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          last_name?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          created_at: string
          endpoint: string
          id: string
          identifier: string
          request_count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          endpoint: string
          id?: string
          identifier: string
          request_count?: number
          window_start?: string
        }
        Update: {
          created_at?: string
          endpoint?: string
          id?: string
          identifier?: string
          request_count?: number
          window_start?: string
        }
        Relationships: []
      }
      recipe_quotas: {
        Row: {
          identifier: string
          updated_at: string
          used_count: number
        }
        ComputedFields: never
        Insert: {
          identifier: string
          updated_at?: string
          used_count?: number
        }
        Update: {
          identifier?: string
          updated_at?: string
          used_count?: number
        }
        Relationships: []
      }
      recipe_requests: {
        Row: {
          created_at: string
          id: string
          identifier: string
          image_claimed: boolean
          nutrition_claimed: boolean
          prompt: string
          status: string
          tier: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          identifier: string
          image_claimed?: boolean
          nutrition_claimed?: boolean
          prompt: string
          status?: string
          tier: string
        }
        Update: {
          created_at?: string
          id?: string
          identifier?: string
          image_claimed?: boolean
          nutrition_claimed?: boolean
          prompt?: string
          status?: string
          tier?: string
        }
        Relationships: []
      }
      search_logs: {
        Row: {
          created_at: string
          id: string
          locale: string | null
          normalized_query: string
          query: string
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          locale?: string | null
          normalized_query: string
          query: string
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          locale?: string | null
          normalized_query?: string
          query?: string
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      site_content: {
        Row: {
          body_en: string | null
          body_fa: string | null
          created_at: string
          extra: NonNullable<Json>
          id: string
          image_url: string | null
          page_key: string
          title_en: string | null
          title_fa: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body_en?: string | null
          body_fa?: string | null
          created_at?: string
          extra?: NonNullable<Json>
          id?: string
          image_url?: string | null
          page_key: string
          title_en?: string | null
          title_fa?: string | null
          updated_at?: string
        }
        Update: {
          body_en?: string | null
          body_fa?: string | null
          created_at?: string
          extra?: NonNullable<Json>
          id?: string
          image_url?: string | null
          page_key?: string
          title_en?: string | null
          title_fa?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      site_visits: {
        Row: {
          created_at: string
          id: string
          locale: string | null
          path: string
          referrer: string | null
          user_id: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          locale?: string | null
          path?: string
          referrer?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          locale?: string | null
          path?: string
          referrer?: string | null
          user_id?: string | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          canceled_at: string | null
          created_at: string
          expires_at: string | null
          id: string
          plan_id: string | null
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canceled_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          plan_id?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          canceled_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          plan_id?: string | null
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "plans"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_recipe_extra: {
        Args: {
          p_identifier: string
          p_kind: string
          p_prompt: string
          p_request_id: string
        }
        Returns: boolean
      }
      cleanup_expired_verification_codes: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      cleanup_old_rate_limits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      complete_payment: {
        Args: {
          p_card_pan: string
          p_code: number
          p_payment_id: string
          p_ref_id: string
        }
        Returns: Json
      }
      fail_payment: {
        Args: { p_code: number; p_payment_id: string; p_status: string }
        Returns: boolean
      }
      finish_recipe_request: {
        Args: { p_request_id: string; p_success: boolean }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      recipe_access_status: {
        Args: { p_identifier: string; p_user_id: string }
        Returns: Json
      }
      reserve_recipe_request: {
        Args: { p_identifier: string; p_prompt: string; p_user_id: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
