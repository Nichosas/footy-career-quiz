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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ad_rewards: {
        Row: {
          ad_type: string
          created_at: string
          date_earned: string
          id: string
          reward_amount: number
          reward_type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          ad_type: string
          created_at?: string
          date_earned?: string
          id?: string
          reward_amount?: number
          reward_type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ad_type?: string
          created_at?: string
          date_earned?: string
          id?: string
          reward_amount?: number
          reward_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_spins: {
        Row: {
          consecutive_days: number
          created_at: string
          has_spun_today: boolean
          id: string
          last_spin_date: string
          spins_available: number
          updated_at: string
          user_id: string
        }
        Insert: {
          consecutive_days?: number
          created_at?: string
          has_spun_today?: boolean
          id?: string
          last_spin_date?: string
          spins_available?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          consecutive_days?: number
          created_at?: string
          has_spun_today?: boolean
          id?: string
          last_spin_date?: string
          spins_available?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      energy_system: {
        Row: {
          created_at: string
          current_energy: number
          id: string
          last_recharge_time: string
          max_energy: number
          recharge_rate: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          current_energy?: number
          id?: string
          last_recharge_time?: string
          max_energy?: number
          recharge_rate?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_energy?: number
          id?: string
          last_recharge_time?: string
          max_energy?: number
          recharge_rate?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      game_progress: {
        Row: {
          best_streak: number
          created_at: string
          current_streak: number
          game_mode: Database["public"]["Enums"]["game_mode"]
          games_played: number
          id: string
          level: number
          level_ads_shown: number | null
          score: number
          total_score: number
          updated_at: string
          user_id: string
        }
        Insert: {
          best_streak?: number
          created_at?: string
          current_streak?: number
          game_mode: Database["public"]["Enums"]["game_mode"]
          games_played?: number
          id?: string
          level?: number
          level_ads_shown?: number | null
          score?: number
          total_score?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          best_streak?: number
          created_at?: string
          current_streak?: number
          game_mode?: Database["public"]["Enums"]["game_mode"]
          games_played?: number
          id?: string
          level?: number
          level_ads_shown?: number | null
          score?: number
          total_score?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      leaderboard: {
        Row: {
          best_level: number
          best_score: number
          best_streak: number
          game_mode: Database["public"]["Enums"]["game_mode"]
          id: string
          last_updated: string
          total_games: number
          user_id: string
          username: string
        }
        Insert: {
          best_level?: number
          best_score?: number
          best_streak?: number
          game_mode: Database["public"]["Enums"]["game_mode"]
          id?: string
          last_updated?: string
          total_games?: number
          user_id: string
          username: string
        }
        Update: {
          best_level?: number
          best_score?: number
          best_streak?: number
          game_mode?: Database["public"]["Enums"]["game_mode"]
          id?: string
          last_updated?: string
          total_games?: number
          user_id?: string
          username?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          id: string
          updated_at: string
          user_id: string
          username: string
        }
        Insert: {
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
          username: string
        }
        Update: {
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
          username?: string
        }
        Relationships: []
      }
      purchases: {
        Row: {
          cost: number
          created_at: string
          id: string
          item_name: string
          item_type: string
          quantity: number
          user_id: string
        }
        Insert: {
          cost: number
          created_at?: string
          id?: string
          item_name: string
          item_type: string
          quantity?: number
          user_id: string
        }
        Update: {
          cost?: number
          created_at?: string
          id?: string
          item_name?: string
          item_type?: string
          quantity?: number
          user_id?: string
        }
        Relationships: []
      }
      spin_rewards: {
        Row: {
          amount: number
          created_at: string
          description: string
          id: string
          reward_type: Database["public"]["Enums"]["reward_type"]
          spin_date: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          description: string
          id?: string
          reward_type: Database["public"]["Enums"]["reward_type"]
          spin_date?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string
          id?: string
          reward_type?: Database["public"]["Enums"]["reward_type"]
          spin_date?: string
          user_id?: string
        }
        Relationships: []
      }
      user_credits: {
        Row: {
          created_at: string
          credits: number
          daily_ads_watched: number | null
          id: string
          last_ad_date: string | null
          total_earned: number
          total_spent: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          credits?: number
          daily_ads_watched?: number | null
          id?: string
          last_ad_date?: string | null
          total_earned?: number
          total_spent?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          credits?: number
          daily_ads_watched?: number | null
          id?: string
          last_ad_date?: string | null
          total_earned?: number
          total_spent?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      recharge_energy: {
        Args: { user_uuid: string }
        Returns: number
      }
      use_energy: {
        Args: { amount?: number; user_uuid: string }
        Returns: boolean
      }
    }
    Enums: {
      game_mode: "classic" | "retro" | "survival"
      reward_type: "credits" | "energy" | "hint" | "skip" | "life" | "bonus"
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
      game_mode: ["classic", "retro", "survival"],
      reward_type: ["credits", "energy", "hint", "skip", "life", "bonus"],
    },
  },
} as const
