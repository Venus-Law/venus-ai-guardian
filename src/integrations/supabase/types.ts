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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      broken_link_reports: {
        Row: {
          created_at: string
          id: string
          note: string | null
          page_url: string
          reported_url: string | null
          status: string
          tool_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          page_url: string
          reported_url?: string | null
          status?: string
          tool_name: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          page_url?: string
          reported_url?: string | null
          status?: string
          tool_name?: string
        }
        Relationships: []
      }
      clients: {
        Row: {
          company: string
          created_at: string
          email: string
          id: string
          industry: string
          jurisdictions: string
          name: string
          notes: string
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string
          created_at?: string
          email?: string
          id?: string
          industry?: string
          jurisdictions?: string
          name: string
          notes?: string
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          company?: string
          created_at?: string
          email?: string
          id?: string
          industry?: string
          jurisdictions?: string
          name?: string
          notes?: string
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_inquiries: {
        Row: {
          admin_note: string | null
          ai_competency: string | null
          company: string | null
          created_at: string
          email: string
          id: string
          inquiry_context: string | null
          inquiry_type: string
          legal_advice_interest: string | null
          message: string
          name: string
          practice_area: string
          review_status: string
          reviewed_at: string | null
          role: string | null
          source_page: string | null
          submitted_by: string | null
          timeline: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          ai_competency?: string | null
          company?: string | null
          created_at?: string
          email: string
          id?: string
          inquiry_context?: string | null
          inquiry_type?: string
          legal_advice_interest?: string | null
          message: string
          name: string
          practice_area: string
          review_status?: string
          reviewed_at?: string | null
          role?: string | null
          source_page?: string | null
          submitted_by?: string | null
          timeline?: string | null
        }
        Update: {
          admin_note?: string | null
          ai_competency?: string | null
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          inquiry_context?: string | null
          inquiry_type?: string
          legal_advice_interest?: string | null
          message?: string
          name?: string
          practice_area?: string
          review_status?: string
          reviewed_at?: string | null
          role?: string | null
          source_page?: string | null
          submitted_by?: string | null
          timeline?: string | null
        }
        Relationships: []
      }
      kb_documents: {
        Row: {
          content: string
          created_at: string
          embedding: string
          id: string
          source: string
          title: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          embedding: string
          id?: string
          source: string
          title: string
          url?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          embedding?: string
          id?: string
          source?: string
          title?: string
          url?: string | null
        }
        Relationships: []
      }
      marketing_reviews: {
        Row: {
          content: string
          created_at: string
          id: string
          jurisdiction: string
          material_type: string
          result: NonNullable<Json>
          risk_level: string
          risk_score: number
          summary: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          jurisdiction: string
          material_type: string
          result: NonNullable<Json>
          risk_level: string
          risk_score: number
          summary: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          jurisdiction?: string
          material_type?: string
          result?: NonNullable<Json>
          risk_level?: string
          risk_score?: number
          summary?: string
        }
        Relationships: []
      }
      proposals: {
        Row: {
          body: string
          client_id: string
          created_at: string
          fee_structure: string
          id: string
          recipient_email: string
          scope: string
          sent_at: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          client_id: string
          created_at?: string
          fee_structure?: string
          id?: string
          recipient_email?: string
          scope?: string
          sent_at?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Update: {
          body?: string
          client_id?: string
          created_at?: string
          fee_structure?: string
          id?: string
          recipient_email?: string
          scope?: string
          sent_at?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      risk_assessments: {
        Row: {
          admin_note: string | null
          answers: NonNullable<Json>
          created_at: string
          id: string
          industry: string
          jurisdictions: string
          organization: string
          report: string
          review_status: string
          reviewed_at: string | null
          risk_percent: number
          risk_tier: string
          score: NonNullable<Json>
          submitted_by: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          industry?: string
          jurisdictions?: string
          organization?: string
          report?: string
          review_status?: string
          reviewed_at?: string | null
          risk_percent?: number
          risk_tier?: string
          score?: NonNullable<Json>
          submitted_by?: string | null
        }
        Update: {
          admin_note?: string | null
          answers?: NonNullable<Json>
          created_at?: string
          id?: string
          industry?: string
          jurisdictions?: string
          organization?: string
          report?: string
          review_status?: string
          reviewed_at?: string | null
          risk_percent?: number
          risk_tier?: string
          score?: NonNullable<Json>
          submitted_by?: string | null
        }
        Relationships: []
      }
      site_media: {
        Row: {
          content_type: string | null
          key: string
          path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_type?: string | null
          key: string
          path: string
          updated_at?: string
        }
        Update: {
          content_type?: string | null
          key?: string
          path?: string
          updated_at?: string
        }
        Relationships: []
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
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      match_kb_documents: {
        Args: { match_count?: number; query_embedding: string }
        Returns: {
          content: string
          id: string
          similarity: number
          source: string
          title: string
          url: string
        }[]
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
