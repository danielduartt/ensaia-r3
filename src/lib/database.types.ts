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
    PostgrestVersion: "17.1"
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      evento_musicas: {
        Row: {
          evento_id: string
          musica_id: string
          ordem: number
          resultado: Database["public"]["Enums"]["resultado_ensaio"] | null
          tom: string | null
        }
        ComputedFields: never
        Insert: {
          evento_id: string
          musica_id: string
          ordem: number
          resultado?: Database["public"]["Enums"]["resultado_ensaio"] | null
          tom?: string | null
        }
        Update: {
          evento_id?: string
          musica_id?: string
          ordem?: number
          resultado?: Database["public"]["Enums"]["resultado_ensaio"] | null
          tom?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evento_musicas_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evento_musicas_musica_id_fkey"
            columns: ["musica_id"]
            isOneToOne: false
            referencedRelation: "musicas"
            referencedColumns: ["id"]
          },
        ]
      }
      evento_participantes: {
        Row: {
          evento_id: string
          funcao: string
          pessoa_id: string
        }
        ComputedFields: never
        Insert: {
          evento_id: string
          funcao: string
          pessoa_id: string
        }
        Update: {
          evento_id?: string
          funcao?: string
          pessoa_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "evento_participantes_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "eventos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evento_participantes_pessoa_id_fkey"
            columns: ["pessoa_id"]
            isOneToOne: false
            referencedRelation: "pessoas"
            referencedColumns: ["id"]
          },
        ]
      }
      eventos: {
        Row: {
          concluido: boolean
          created_at: string
          data: string
          hora: string
          id: string
          local: string
          ministerio_id: string
          tipo: Database["public"]["Enums"]["tipo_evento"]
        }
        ComputedFields: never
        Insert: {
          concluido?: boolean
          created_at?: string
          data: string
          hora: string
          id?: string
          local?: string
          ministerio_id: string
          tipo: Database["public"]["Enums"]["tipo_evento"]
        }
        Update: {
          concluido?: boolean
          created_at?: string
          data?: string
          hora?: string
          id?: string
          local?: string
          ministerio_id?: string
          tipo?: Database["public"]["Enums"]["tipo_evento"]
        }
        Relationships: [
          {
            foreignKeyName: "eventos_ministerio_id_fkey"
            columns: ["ministerio_id"]
            isOneToOne: false
            referencedRelation: "ministerios"
            referencedColumns: ["id"]
          },
        ]
      }
      membros_ministerio: {
        Row: {
          bloqueado: boolean
          created_at: string
          funcoes: string[]
          ministerio_id: string
          papel: Database["public"]["Enums"]["papel_membro"]
          pessoa_id: string
        }
        ComputedFields: never
        Insert: {
          bloqueado?: boolean
          created_at?: string
          funcoes?: string[]
          ministerio_id: string
          papel?: Database["public"]["Enums"]["papel_membro"]
          pessoa_id: string
        }
        Update: {
          bloqueado?: boolean
          created_at?: string
          funcoes?: string[]
          ministerio_id?: string
          papel?: Database["public"]["Enums"]["papel_membro"]
          pessoa_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "membros_ministerio_ministerio_id_fkey"
            columns: ["ministerio_id"]
            isOneToOne: false
            referencedRelation: "ministerios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membros_ministerio_pessoa_id_fkey"
            columns: ["pessoa_id"]
            isOneToOne: false
            referencedRelation: "pessoas"
            referencedColumns: ["id"]
          },
        ]
      }
      ministerios: {
        Row: {
          created_at: string
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nome: string
        }
        Update: {
          created_at?: string
          id?: string
          nome?: string
        }
        Relationships: []
      }
      musicas: {
        Row: {
          arquivada_em: string | null
          bpm: number | null
          created_at: string
          id: string
          link_cifra: string | null
          link_letra: string | null
          link_spotify: string | null
          link_youtube: string | null
          ministerio_id: string
          posicao_fila: number | null
          status: Database["public"]["Enums"]["status_musica"]
          titulo: string
          tom: string | null
          vocalista_id: string | null
        }
        ComputedFields: never
        Insert: {
          arquivada_em?: string | null
          bpm?: number | null
          created_at?: string
          id?: string
          link_cifra?: string | null
          link_letra?: string | null
          link_spotify?: string | null
          link_youtube?: string | null
          ministerio_id: string
          posicao_fila?: number | null
          status?: Database["public"]["Enums"]["status_musica"]
          titulo: string
          tom?: string | null
          vocalista_id?: string | null
        }
        Update: {
          arquivada_em?: string | null
          bpm?: number | null
          created_at?: string
          id?: string
          link_cifra?: string | null
          link_letra?: string | null
          link_spotify?: string | null
          link_youtube?: string | null
          ministerio_id?: string
          posicao_fila?: number | null
          status?: Database["public"]["Enums"]["status_musica"]
          titulo?: string
          tom?: string | null
          vocalista_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "musicas_ministerio_id_fkey"
            columns: ["ministerio_id"]
            isOneToOne: false
            referencedRelation: "ministerios"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vocalista_e_membro_do_ministerio"
            columns: ["ministerio_id", "vocalista_id"]
            isOneToOne: false
            referencedRelation: "membros_ministerio"
            referencedColumns: ["ministerio_id", "pessoa_id"]
          },
        ]
      }
      pessoas: {
        Row: {
          auth_user_id: string | null
          created_at: string
          email: string | null
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          auth_user_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nome: string
        }
        Update: {
          auth_user_id?: string | null
          created_at?: string
          email?: string | null
          id?: string
          nome?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      compartilha_ministerio: { Args: { p_pessoa: string }; Returns: boolean }
      finalizar_ensaio: {
        Args: { p_aprovadas: string[]; p_evento_id: string }
        Returns: undefined
      }
      is_admin: { Args: { p_ministerio: string }; Returns: boolean }
      is_gestor: { Args: { p_ministerio: string }; Returns: boolean }
      is_membro: { Args: { p_ministerio: string }; Returns: boolean }
      minha_pessoa_id: { Args: Record<PropertyKey, never>; Returns: string }
      ministerio_do_evento: { Args: { p_evento: string }; Returns: string }
    }
    Enums: {
      papel_membro: "admin" | "moderador" | "membro"
      resultado_ensaio: "aprovada" | "repetir"
      status_musica: "pendente" | "ensaiada"
      tipo_evento: "ensaio" | "apresentacao"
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      papel_membro: ["admin", "moderador", "membro"],
      resultado_ensaio: ["aprovada", "repetir"],
      status_musica: ["pendente", "ensaiada"],
      tipo_evento: ["ensaio", "apresentacao"],
    },
  },
} as const
