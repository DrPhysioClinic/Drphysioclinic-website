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
      admin_activity_logs: {
        Row: {
          action: string
          admin_user_id: string | null
          created_at: string | null
          id: string
          metadata: Json | null
          record_id: string | null
          table_name: string | null
        }
        Insert: {
          action: string
          admin_user_id?: string | null
          created_at?: string | null
          id?: string
          metadata?: Json | null
          record_id?: string | null
          table_name?: string | null
        }
        Update: {
          action?: string
          admin_user_id?: string | null
          created_at?: string | null
          id?: string
          metadata?: Json | null
          record_id?: string | null
          table_name?: string | null
        }
        Relationships: []
      }
      admins: {
        Row: {
          created_at: string | null
          email: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email?: string | null
          user_id?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          created_at: string | null
          event_name: string | null
          event_type: string
          id: string
          ip_hash: string | null
          metadata: Json | null
          source_page: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string | null
          event_name?: string | null
          event_type: string
          id?: string
          ip_hash?: string | null
          metadata?: Json | null
          source_page?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string | null
          event_name?: string | null
          event_type?: string
          id?: string
          ip_hash?: string | null
          metadata?: Json | null
          source_page?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      attendances: {
        Row: {
          id: string
          created_at: string
          patient_name: string | null
          phone: string | null
          unique_code: string | null
          status: string
          attendance_date: string
          visit_type: string | null
          attendance_time: string | null
          staff_name: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          patient_name?: string | null
          phone?: string | null
          unique_code?: string | null
          status: string
          attendance_date: string
          visit_type?: string | null
          attendance_time?: string | null
          staff_name?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          patient_name?: string | null
          phone?: string | null
          unique_code?: string | null
          status?: string
          attendance_date?: string
          visit_type?: string | null
          attendance_time?: string | null
          staff_name?: string | null
        }
        Relationships: []
      }
      appointments: {
        Row: {
          cancellation_email_sent: boolean | null
          confirmation_email_sent: boolean | null
          consultation_type: string | null
          created_at: string | null
          doctor_notes: string | null
          email: string | null
          id: string
          notes: string | null
          outlook_event_id: string | null
          patient_name: string
          phone: string
          preferred_date: string | null
          preferred_time: string | null
          review_email_sent: boolean | null
          service_id: string | null
          source_page: string | null
          status: string | null
          terms_accepted: boolean | null
          updated_at: string | null
          zoom_join_url: string | null
          zoom_meeting_id: string | null
          zoom_start_url: string | null
        }
        Insert: {
          cancellation_email_sent?: boolean | null
          confirmation_email_sent?: boolean | null
          consultation_type?: string | null
          created_at?: string | null
          doctor_notes?: string | null
          email?: string | null
          id?: string
          notes?: string | null
          outlook_event_id?: string | null
          patient_name: string
          phone: string
          preferred_date?: string | null
          preferred_time?: string | null
          review_email_sent?: boolean | null
          service_id?: string | null
          source_page?: string | null
          status?: string | null
          terms_accepted?: boolean | null
          updated_at?: string | null
          zoom_join_url?: string | null
          zoom_meeting_id?: string | null
          zoom_start_url?: string | null
        }
        Update: {
          cancellation_email_sent?: boolean | null
          confirmation_email_sent?: boolean | null
          consultation_type?: string | null
          created_at?: string | null
          doctor_notes?: string | null
          email?: string | null
          id?: string
          notes?: string | null
          outlook_event_id?: string | null
          patient_name?: string
          phone?: string
          preferred_date?: string | null
          preferred_time?: string | null
          review_email_sent?: boolean | null
          service_id?: string | null
          source_page?: string | null
          status?: string | null
          terms_accepted?: boolean | null
          updated_at?: string | null
          zoom_join_url?: string | null
          zoom_meeting_id?: string | null
          zoom_start_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      areas: {
        Row: {
          body: string | null
          created_at: string | null
          how_to_reach: string | null
          id: string
          is_published: boolean | null
          scheduled_at: string | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          title: string
          updated_at: string | null
          why_choose_us: string | null
        }
        Insert: {
          body?: string | null
          created_at?: string | null
          how_to_reach?: string | null
          id?: string
          is_published?: boolean | null
          scheduled_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          title: string
          updated_at?: string | null
          why_choose_us?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string | null
          how_to_reach?: string | null
          id?: string
          is_published?: boolean | null
          scheduled_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          title?: string
          updated_at?: string | null
          why_choose_us?: string | null
        }
        Relationships: []
      }
      conditions: {
        Row: {
          author_id: string | null
          body: string | null
          created_at: string | null
          id: string
          is_published: boolean | null
          reviewed_at: string | null
          reviewed_by: string | null
          scheduled_at: string | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          symptoms: string | null
          title: string
          treatment: string | null
          updated_at: string | null
          when_to_see: string | null
        }
        Insert: {
          author_id?: string | null
          body?: string | null
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scheduled_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          symptoms?: string | null
          title: string
          treatment?: string | null
          updated_at?: string | null
          when_to_see?: string | null
        }
        Update: {
          author_id?: string | null
          body?: string | null
          created_at?: string | null
          id?: string
          is_published?: boolean | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scheduled_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          symptoms?: string | null
          title?: string
          treatment?: string | null
          updated_at?: string | null
          when_to_see?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conditions_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conditions_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctors: {
        Row: {
          bio: string | null
          created_at: string | null
          cutout_url: string | null
          education: string | null
          email: string | null
          experience_years: number | null
          hero_bio: string | null
          homepage_label: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          is_published: boolean | null
          memberships: string | null
          name: string
          phone: string | null
          registration_no: string | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          sort_order: number | null
          specialization: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          bio?: string | null
          created_at?: string | null
          cutout_url?: string | null
          education?: string | null
          email?: string | null
          experience_years?: number | null
          hero_bio?: string | null
          homepage_label?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          memberships?: string | null
          name: string
          phone?: string | null
          registration_no?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          sort_order?: number | null
          specialization?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string | null
          cutout_url?: string | null
          education?: string | null
          email?: string | null
          experience_years?: number | null
          hero_bio?: string | null
          homepage_label?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          memberships?: string | null
          name?: string
          phone?: string | null
          registration_no?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          sort_order?: number | null
          specialization?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          contact: string
          created_at: string | null
          id: string
          message: string | null
          notes: Json | null
          name: string
          source_page: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          contact: string
          created_at?: string | null
          id?: string
          message?: string | null
          notes?: Json | null
          name: string
          source_page?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          contact?: string
          created_at?: string | null
          id?: string
          message?: string | null
          notes?: Json | null
          name?: string
          source_page?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      gallery: {
        Row: {
          alt_text: string | null
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          image_url: string
          is_featured: boolean | null
          is_published: boolean | null
          sort_order: number | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          alt_text?: string | null
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url: string
          is_featured?: boolean | null
          is_published?: boolean | null
          sort_order?: number | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          alt_text?: string | null
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          sort_order?: number | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      info_pages: {
        Row: {
          content: string | null
          created_at: string | null
          id: string
          image_url: string | null
          image_urls: string[] | null
          is_published: boolean | null
          seo_description: string | null
          seo_title: string | null
          slug: string | null
          sort_order: number | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          content?: string | null
          created_at?: string | null
          id?: string
          image_url?: string | null
          image_urls?: string[] | null
          is_published?: boolean | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string | null
          sort_order?: number | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          id?: string
          image_url?: string | null
          image_urls?: string[] | null
          is_published?: boolean | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string | null
          sort_order?: number | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          created_at: string | null
          email: string
          id: string
          source_page: string | null
          status: string | null
        }
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          source_page?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          source_page?: string | null
          status?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string | null
          id: string
          is_read: boolean | null
          link: string | null
          message: string
          title: string
          type: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          link?: string | null
          message: string
          title: string
          type: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          link?: string | null
          message?: string
          title?: string
          type?: string
        }
        Relationships: []
      }
      reference_trees: {
        Row: {
          created_at: string
          edges: Json
          id: string
          name: string
          nodes: Json
          updated_at: string
        }
        Insert: {
          created_at?: string
          edges?: Json
          id?: string
          name?: string
          nodes?: Json
          updated_at?: string
        }
        Update: {
          created_at?: string
          edges?: Json
          id?: string
          name?: string
          nodes?: Json
          updated_at?: string
        }
        Relationships: []
      }
      services: {
        Row: {
          category: string | null
          created_at: string | null
          doctor_id: string | null
          faqs: Json | null
          full_description: string | null
          gallery_urls: string[] | null
          hero_image_url: string | null
          id: string
          is_featured: boolean | null
          is_published: boolean | null
          old_price: number | null
          price: number | null
          scheduled_at: string | null
          seo_description: string | null
          seo_title: string | null
          short_description: string | null
          slug: string
          sort_order: number | null
          tags: string[] | null
          title: string
          updated_at: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          doctor_id?: string | null
          faqs?: Json | null
          full_description?: string | null
          gallery_urls?: string[] | null
          hero_image_url?: string | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          old_price?: number | null
          price?: number | null
          scheduled_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          short_description?: string | null
          slug: string
          sort_order?: number | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          doctor_id?: string | null
          faqs?: Json | null
          full_description?: string | null
          gallery_urls?: string[] | null
          hero_image_url?: string | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          old_price?: number | null
          price?: number | null
          scheduled_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          short_description?: string | null
          slug?: string
          sort_order?: number | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "services_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      settings: {
        Row: {
          address: string | null
          clinic_name: string
          created_at: string | null
          email: string | null
          favicon_url: string | null
          google_maps_url: string | null
          id: string
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          opening_hours: string | null
          phone_primary: string | null
          phone_secondary: string | null
          seo_description: string | null
          seo_title: string | null
          tagline: string | null
          updated_at: string | null
          whatsapp_number: string | null
        }
        Insert: {
          address?: string | null
          clinic_name: string
          created_at?: string | null
          email?: string | null
          favicon_url?: string | null
          google_maps_url?: string | null
          id?: string
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          opening_hours?: string | null
          phone_primary?: string | null
          phone_secondary?: string | null
          seo_description?: string | null
          seo_title?: string | null
          tagline?: string | null
          updated_at?: string | null
          whatsapp_number?: string | null
        }
        Update: {
          address?: string | null
          clinic_name?: string
          created_at?: string | null
          email?: string | null
          favicon_url?: string | null
          google_maps_url?: string | null
          id?: string
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          opening_hours?: string | null
          phone_primary?: string | null
          phone_secondary?: string | null
          seo_description?: string | null
          seo_title?: string | null
          tagline?: string | null
          updated_at?: string | null
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      slug_redirects: {
        Row: {
          created_at: string
          entity_type: string
          id: string
          new_slug: string
          old_slug: string
        }
        Insert: {
          created_at?: string
          entity_type: string
          id?: string
          new_slug: string
          old_slug: string
        }
        Update: {
          created_at?: string
          entity_type?: string
          id?: string
          new_slug?: string
          old_slug?: string
        }
        Relationships: []
      }
      social_links: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          label: string | null
          platform: string
          sort_order: number | null
          updated_at: string | null
          url: string | null
          username: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label?: string | null
          platform: string
          sort_order?: number | null
          updated_at?: string | null
          url?: string | null
          username?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label?: string | null
          platform?: string
          sort_order?: number | null
          updated_at?: string | null
          url?: string | null
          username?: string | null
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          created_at: string | null
          google_review_id: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          is_published: boolean | null
          patient_name: string
          rating: number | null
          review_created_at: string | null
          review_updated_at: string | null
          sort_order: number | null
          source: string | null
          testimonial: string
          treatment_category: string | null
          updated_at: string | null
          video_url: string | null
        }
        Insert: {
          created_at?: string | null
          google_review_id?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          patient_name: string
          rating?: number | null
          review_created_at?: string | null
          review_updated_at?: string | null
          sort_order?: number | null
          source?: string | null
          testimonial: string
          treatment_category?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          created_at?: string | null
          google_review_id?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          patient_name?: string
          rating?: number | null
          review_created_at?: string | null
          review_updated_at?: string | null
          sort_order?: number | null
          source?: string | null
          testimonial?: string
          treatment_category?: string | null
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      updates: {
        Row: {
          author_id: string | null
          category: string | null
          content: string | null
          created_at: string | null
          excerpt: string | null
          id: string
          image_url: string | null
          is_featured: boolean | null
          is_published: boolean | null
          published_at: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          scheduled_at: string | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          tags: string[] | null
          title: string
          updated_at: string | null
        }
        Insert: {
          author_id?: string | null
          category?: string | null
          content?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          published_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scheduled_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          tags?: string[] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          author_id?: string | null
          category?: string | null
          content?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          image_url?: string | null
          is_featured?: boolean | null
          is_published?: boolean | null
          published_at?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          scheduled_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          tags?: string[] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "updates_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "updates_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      videos: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          is_featured: boolean | null
          is_published: boolean | null
          slug: string | null
          sort_order: number | null
          thumbnail_url: string | null
          title: string | null
          updated_at: string | null
          video_url: string
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          slug?: string | null
          sort_order?: number | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          video_url: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          is_featured?: boolean | null
          is_published?: boolean | null
          slug?: string | null
          sort_order?: number | null
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string | null
          video_url?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_visitor_stats:
        | {
            Args: never
            Returns: {
              month_start: string
              total_pageviews: number
              unique_visitors: number
            }[]
          }
        | {
            Args: { p_year?: number }
            Returns: {
              month_start: string
              total_pageviews: number
              unique_visitors: number
            }[]
          }
      is_admin: { Args: never; Returns: boolean }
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

// Helper Types
export type Doctor = Tables<"doctors">;
export type Service = Tables<"services">;
export type Testimonial = Tables<"testimonials">;
export type GalleryItem = Tables<"gallery">;
export type Update = Tables<"updates">;
export type Video = Tables<"videos">;
export type InfoPage = Tables<"info_pages">;
export type Settings = Tables<"settings">;
export type SocialLink = Tables<"social_links">;
export type Condition = Tables<"conditions">;
export type Area = Tables<"areas">;
export type Appointment = Tables<"appointments">;
export type Attendance = Tables<"attendances">;

