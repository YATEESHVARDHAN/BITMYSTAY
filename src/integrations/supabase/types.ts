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
      bids: {
        Row: {
          bid_amount: number
          check_in: string
          check_out: string
          counter_amount: number | null
          counter_message: string | null
          created_at: string
          expires_at: string
          guest_id: string
          guests_count: number
          hotel_id: string
          id: string
          message: string | null
          rejection_reason: string | null
          room_type_id: string | null
          status: Database["public"]["Enums"]["bid_status"]
          updated_at: string
        }
        Insert: {
          bid_amount: number
          check_in: string
          check_out: string
          counter_amount?: number | null
          counter_message?: string | null
          created_at?: string
          expires_at?: string
          guest_id: string
          guests_count?: number
          hotel_id: string
          id?: string
          message?: string | null
          rejection_reason?: string | null
          room_type_id?: string | null
          status?: Database["public"]["Enums"]["bid_status"]
          updated_at?: string
        }
        Update: {
          bid_amount?: number
          check_in?: string
          check_out?: string
          counter_amount?: number | null
          counter_message?: string | null
          created_at?: string
          expires_at?: string
          guest_id?: string
          guests_count?: number
          hotel_id?: string
          id?: string
          message?: string | null
          rejection_reason?: string | null
          room_type_id?: string | null
          status?: Database["public"]["Enums"]["bid_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bids_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bids_room_type_id_fkey"
            columns: ["room_type_id"]
            isOneToOne: false
            referencedRelation: "room_types"
            referencedColumns: ["id"]
          },
        ]
      }
      hotels: {
        Row: {
          address: string | null
          amenities: string[] | null
          base_price: number
          city: string
          country: string
          cover_image: string | null
          created_at: string
          description: string | null
          gallery: string[] | null
          hotel_type: string | null
          id: string
          name: string
          partner_id: string | null
          rating: number | null
          review_count: number | null
          slug: string
          tagline: string | null
        }
        Insert: {
          address?: string | null
          amenities?: string[] | null
          base_price: number
          city: string
          country: string
          cover_image?: string | null
          created_at?: string
          description?: string | null
          gallery?: string[] | null
          hotel_type?: string | null
          id?: string
          name: string
          partner_id?: string | null
          rating?: number | null
          review_count?: number | null
          slug: string
          tagline?: string | null
        }
        Update: {
          address?: string | null
          amenities?: string[] | null
          base_price?: number
          city?: string
          country?: string
          cover_image?: string | null
          created_at?: string
          description?: string | null
          gallery?: string[] | null
          hotel_type?: string | null
          id?: string
          name?: string
          partner_id?: string | null
          rating?: number | null
          review_count?: number | null
          slug?: string
          tagline?: string | null
        }
        Relationships: []
      }
      partners: {
        Row: {
          address: string | null
          bank_account: string | null
          business_name: string
          check_in_time: string | null
          check_out_time: string | null
          city: string | null
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          created_at: string
          description: string | null
          gst_number: string | null
          hotel_type: string | null
          id: string
          tax_info: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          bank_account?: string | null
          business_name: string
          check_in_time?: string | null
          check_out_time?: string | null
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          gst_number?: string | null
          hotel_type?: string | null
          id: string
          tax_info?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          bank_account?: string | null
          business_name?: string
          check_in_time?: string | null
          check_out_time?: string | null
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          gst_number?: string | null
          hotel_type?: string | null
          id?: string
          tax_info?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address: string | null
          avatar_url: string | null
          country: string | null
          created_at: string
          currency: string | null
          date_of_birth: string | null
          email: string | null
          first_name: string | null
          gender: string | null
          id: string
          language: string | null
          last_name: string | null
          notif_email: boolean | null
          notif_promo: boolean | null
          notif_push: boolean | null
          notif_sms: boolean | null
          phone: string | null
          theme: string | null
          timezone: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          avatar_url?: string | null
          country?: string | null
          created_at?: string
          currency?: string | null
          date_of_birth?: string | null
          email?: string | null
          first_name?: string | null
          gender?: string | null
          id: string
          language?: string | null
          last_name?: string | null
          notif_email?: boolean | null
          notif_promo?: boolean | null
          notif_push?: boolean | null
          notif_sms?: boolean | null
          phone?: string | null
          theme?: string | null
          timezone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          avatar_url?: string | null
          country?: string | null
          created_at?: string
          currency?: string | null
          date_of_birth?: string | null
          email?: string | null
          first_name?: string | null
          gender?: string | null
          id?: string
          language?: string | null
          last_name?: string | null
          notif_email?: boolean | null
          notif_promo?: boolean | null
          notif_push?: boolean | null
          notif_sms?: boolean | null
          phone?: string | null
          theme?: string | null
          timezone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      room_types: {
        Row: {
          capacity: number
          description: string | null
          hotel_id: string
          id: string
          inventory: number | null
          is_ac: boolean | null
          listed_price: number
          name: string
        }
        Insert: {
          capacity?: number
          description?: string | null
          hotel_id: string
          id?: string
          inventory?: number | null
          is_ac?: boolean | null
          listed_price: number
          name: string
        }
        Update: {
          capacity?: number
          description?: string | null
          hotel_id?: string
          id?: string
          inventory?: number | null
          is_ac?: boolean | null
          listed_price?: number
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "room_types_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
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
      wishlist: {
        Row: {
          created_at: string
          hotel_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          hotel_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          hotel_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlist_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
        ]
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
    }
    Enums: {
      app_role: "guest" | "partner" | "admin"
      bid_status:
        | "open"
        | "counter"
        | "accepted"
        | "rejected"
        | "expired"
        | "closed"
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
    Enums: {
      app_role: ["guest", "partner", "admin"],
      bid_status: [
        "open",
        "counter",
        "accepted",
        "rejected",
        "expired",
        "closed",
      ],
    },
  },
} as const
