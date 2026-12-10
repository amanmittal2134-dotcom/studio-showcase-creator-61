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
      admin_activity_log: {
        Row: {
          created_at: string
          detail: string | null
          email: string | null
          event: string
          id: string
          ip: string
          path: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          email?: string | null
          event: string
          id?: string
          ip?: string
          path?: string | null
        }
        Update: {
          created_at?: string
          detail?: string | null
          email?: string | null
          event?: string
          id?: string
          ip?: string
          path?: string | null
        }
        Relationships: []
      }
      admin_revoked_sessions: {
        Row: {
          created_at: string
          expires_at: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          token_hash: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          token_hash?: string
        }
        Relationships: []
      }
      ai_bot_sightings: {
        Row: {
          bot: string
          first_seen: string
          ip: unknown
          last_seen: string
          path: string
          requests: number
          user_agent: string
        }
        ComputedFields: never
        Insert: {
          bot: string
          first_seen?: string
          ip: unknown
          last_seen?: string
          path: string
          requests?: number
          user_agent: string
        }
        Update: {
          bot?: string
          first_seen?: string
          ip?: unknown
          last_seen?: string
          path?: string
          requests?: number
          user_agent?: string
        }
        Relationships: []
      }
      blocked_ips: {
        Row: {
          created_at: string
          ip: unknown
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ip: unknown
          reason?: string
        }
        Update: {
          created_at?: string
          ip?: unknown
          reason?: string
        }
        Relationships: []
      }
      case_study_stats: {
        Row: {
          likes: number
          slug: string
          updated_at: string
          views: number
        }
        ComputedFields: never
        Insert: {
          likes?: number
          slug: string
          updated_at?: string
          views?: number
        }
        Update: {
          likes?: number
          slug?: string
          updated_at?: string
          views?: number
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          description: string
          email: string
          id: string
          name: string
          read_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          email: string
          id?: string
          name: string
          read_at?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          email?: string
          id?: string
          name?: string
          read_at?: string | null
        }
        Relationships: []
      }
      page_views: {
        Row: {
          country: string | null
          created_at: string
          device: string
          id: string
          path: string
          session_id: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          device?: string
          id?: string
          path: string
          session_id?: string | null
          source?: string
        }
        Update: {
          country?: string | null
          created_at?: string
          device?: string
          id?: string
          path?: string
          session_id?: string | null
          source?: string
        }
        Relationships: []
      }
      resume_downloads: {
        Row: {
          created_at: string
          id: string
          location: string
          page_path: string | null
          referrer: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          location?: string
          page_path?: string | null
          referrer?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          location?: string
          page_path?: string | null
          referrer?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      social_links: {
        Row: {
          created_at: string
          handle: string | null
          id: string
          label: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          handle?: string | null
          id?: string
          label: string
          sort_order?: number
          url: string
        }
        Update: {
          created_at?: string
          handle?: string | null
          id?: string
          label?: string
          sort_order?: number
          url?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      increment_case_study_view: { Args: { _slug: string }; Returns: undefined }
      record_ai_bot_sighting: {
        Args: { _bot: string; _ip: unknown; _path: string; _user_agent: string }
        Returns: undefined
      }
      toggle_case_study_like: {
        Args: { _liked: boolean; _slug: string }
        Returns: undefined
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
    Enums: {},
  },
} as const
