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
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      automatic_print_jobs: {
        Row: {
          created_at: string
          error_code: string | null
          order_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_code?: string | null
          order_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          error_code?: string | null
          order_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "automatic_print_jobs_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      automatic_print_settings: {
        Row: {
          created_at: string
          enabled: boolean
          id: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      blocked_time_slots: {
        Row: {
          blocked_date: string
          blocked_service_type: string
          blocked_time: string
          created_at: string
          id: string
          reason: string | null
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocked_date: string
          blocked_service_type?: string
          blocked_time: string
          created_at?: string
          id?: string
          reason?: string | null
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          blocked_date?: string
          blocked_service_type?: string
          blocked_time?: string
          created_at?: string
          id?: string
          reason?: string | null
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      cart_backup: {
        Row: {
          cart_items: NonNullable<Json>
          created_at: string
          id: string
          is_used: boolean
          order_id: string | null
          restaurant_id: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          cart_items: NonNullable<Json>
          created_at?: string
          id?: string
          is_used?: boolean
          order_id?: string | null
          restaurant_id: string
          session_id: string
        }
        Update: {
          cart_items?: NonNullable<Json>
          created_at?: string
          id?: string
          is_used?: boolean
          order_id?: string | null
          restaurant_id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cart_backup_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          description: string | null
          display_order: number
          id: string
          name: string
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          display_order?: number
          id: string
          name: string
          restaurant_id: string
        }
        Update: {
          description?: string | null
          display_order?: number
          id?: string
          name?: string
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
        ]
      }
      catering_quote_requests: {
        Row: {
          audience: string
          company: string
          created_at: string
          email: string
          event_date: string | null
          event_type: string
          guests: number
          id: string
          location: string
          name: string
          needs: string
          notification_error: string | null
          notification_id: string | null
          notification_status: string
          phone: string
        }
        ComputedFields: never
        Insert: {
          audience: string
          company?: string
          created_at?: string
          email: string
          event_date?: string | null
          event_type: string
          guests: number
          id?: string
          location: string
          name: string
          needs?: string
          notification_error?: string | null
          notification_id?: string | null
          notification_status?: string
          phone: string
        }
        Update: {
          audience?: string
          company?: string
          created_at?: string
          email?: string
          event_date?: string | null
          event_type?: string
          guests?: number
          id?: string
          location?: string
          name?: string
          needs?: string
          notification_error?: string | null
          notification_id?: string | null
          notification_status?: string
          phone?: string
        }
        Relationships: []
      }
      checkout_attempts: {
        Row: {
          client_email: string | null
          created_at: string
          details: string | null
          duration_ms: number | null
          id: string
          order_type: string | null
          outcome: string
          restaurant_id: string | null
          scheduled_for: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          client_email?: string | null
          created_at?: string
          details?: string | null
          duration_ms?: number | null
          id?: string
          order_type?: string | null
          outcome: string
          restaurant_id?: string | null
          scheduled_for?: string | null
          user_agent?: string | null
        }
        Update: {
          client_email?: string | null
          created_at?: string
          details?: string | null
          duration_ms?: number | null
          id?: string
          order_type?: string | null
          outcome?: string
          restaurant_id?: string | null
          scheduled_for?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      checkout_drafts: {
        Row: {
          created_at: string
          id: string
          is_used: boolean
          order_id: string | null
          payload: NonNullable<Json>
          restaurant_id: string | null
          stripe_session_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_used?: boolean
          order_id?: string | null
          payload: NonNullable<Json>
          restaurant_id?: string | null
          stripe_session_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_used?: boolean
          order_id?: string | null
          payload?: NonNullable<Json>
          restaurant_id?: string | null
          stripe_session_id?: string | null
        }
        Relationships: []
      }
      day_based_promotions: {
        Row: {
          applicable_categories: string[] | null
          applicable_days: number[]
          applicable_products: string[] | null
          applicable_restaurants: string[] | null
          created_at: string
          description: string
          discount: number
          end_time: string | null
          id: string
          is_active: boolean
          is_percentage: boolean
          restaurant_id: string
          start_time: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          applicable_categories?: string[] | null
          applicable_days: number[]
          applicable_products?: string[] | null
          applicable_restaurants?: string[] | null
          created_at?: string
          description: string
          discount: number
          end_time?: string | null
          id?: string
          is_active?: boolean
          is_percentage?: boolean
          restaurant_id: string
          start_time?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          applicable_categories?: string[] | null
          applicable_days?: number[]
          applicable_products?: string[] | null
          applicable_restaurants?: string[] | null
          created_at?: string
          description?: string
          discount?: number
          end_time?: string | null
          id?: string
          is_active?: boolean
          is_percentage?: boolean
          restaurant_id?: string
          start_time?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "day_based_promotions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_access_codes: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          label: string
          last_used_at: string | null
          password_hash: string
          restaurant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          label: string
          last_used_at?: string | null
          password_hash: string
          restaurant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string
          last_used_at?: string | null
          password_hash?: string
          restaurant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_access_codes_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_locations: {
        Row: {
          city: string
          created_at: string | null
          id: number
          is_active: boolean | null
          postal_code: string
          restaurant_id: string
        }
        ComputedFields: never
        Insert: {
          city: string
          created_at?: string | null
          id?: number
          is_active?: boolean | null
          postal_code: string
          restaurant_id: string
        }
        Update: {
          city?: string
          created_at?: string | null
          id?: number
          is_active?: boolean | null
          postal_code?: string
          restaurant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_locations_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_sessions: {
        Row: {
          code_id: string
          created_at: string
          expires_at: string
          id: string
          restaurant_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          code_id: string
          created_at?: string
          expires_at: string
          id?: string
          restaurant_id: string
          token_hash: string
        }
        Update: {
          code_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          restaurant_id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_sessions_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "delivery_access_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_zones: {
        Row: {
          available: boolean
          created_at: string | null
          delivery_fee: number | null
          id: string
          min_order: number | null
          name: string
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          created_at?: string | null
          delivery_fee?: number | null
          id?: string
          min_order?: number | null
          name: string
        }
        Update: {
          available?: boolean
          created_at?: string | null
          delivery_fee?: number | null
          id?: string
          min_order?: number | null
          name?: string
        }
        Relationships: []
      }
      event_products: {
        Row: {
          created_at: string | null
          event_id: string | null
          id: string
          product_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          event_id?: string | null
          id?: string
          product_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_id?: string | null
          id?: string
          product_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_products_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "special_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      featured_products_settings: {
        Row: {
          created_at: string
          id: string
          show_exclusivites: boolean
          show_nouveautes: boolean
          show_populaires: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          show_exclusivites?: boolean
          show_nouveautes?: boolean
          show_populaires?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          show_exclusivites?: boolean
          show_nouveautes?: boolean
          show_populaires?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      homepage_sections: {
        Row: {
          id: number
          section_data: NonNullable<Json>
          section_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          section_data: NonNullable<Json>
          section_name: string
          updated_at?: string
        }
        Update: {
          id?: number
          section_data?: NonNullable<Json>
          section_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      lexicon: {
        Row: {
          category: string
          created_at: string
          definition: string
          id: string
          updated_at: string
          word: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          definition: string
          id?: string
          updated_at?: string
          word: string
        }
        Update: {
          category?: string
          created_at?: string
          definition?: string
          id?: string
          updated_at?: string
          word?: string
        }
        Relationships: []
      }
      order_analytics: {
        Row: {
          created_at: string | null
          date: string
          id: string
          total_orders: number | null
          total_revenue: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date?: string
          id?: string
          total_orders?: number | null
          total_revenue?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date?: string
          id?: string
          total_orders?: number | null
          total_revenue?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      order_items: {
        Row: {
          created_at: string | null
          id: string
          order_id: string
          price: number
          product_id: string
          quantity: number
          special_instructions: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          order_id: string
          price: number
          product_id: string
          quantity: number
          special_instructions?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          order_id?: string
          price?: number
          product_id?: string
          quantity?: number
          special_instructions?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          allergies: string[] | null
          auto_print_eligible: boolean
          client_email: string | null
          client_name: string | null
          client_phone: string | null
          contact_preference: string | null
          created_at: string | null
          customer_notes: string | null
          delivery_address_id: string | null
          delivery_city: string | null
          delivery_fee: number
          delivery_instructions: string | null
          delivery_postal_code: string | null
          delivery_street: string | null
          discount: number | null
          id: string
          items_summary: NonNullable<Json>
          order_type: string
          payment_method: string
          payment_status: string
          pickup_time: string | null
          promo_code: string | null
          restaurant_id: string
          scheduled_for: string
          status: string
          stripe_receipt_url: string | null
          stripe_session_id: string | null
          subtotal: number
          tax: number
          tip: number | null
          total: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          allergies?: string[] | null
          auto_print_eligible?: boolean
          client_email?: string | null
          client_name?: string | null
          client_phone?: string | null
          contact_preference?: string | null
          created_at?: string | null
          customer_notes?: string | null
          delivery_address_id?: string | null
          delivery_city?: string | null
          delivery_fee: number
          delivery_instructions?: string | null
          delivery_postal_code?: string | null
          delivery_street?: string | null
          discount?: number | null
          id?: string
          items_summary?: NonNullable<Json>
          order_type: string
          payment_method: string
          payment_status?: string
          pickup_time?: string | null
          promo_code?: string | null
          restaurant_id: string
          scheduled_for: string
          status?: string
          stripe_receipt_url?: string | null
          stripe_session_id?: string | null
          subtotal: number
          tax: number
          tip?: number | null
          total: number
          user_id?: string | null
        }
        Update: {
          allergies?: string[] | null
          auto_print_eligible?: boolean
          client_email?: string | null
          client_name?: string | null
          client_phone?: string | null
          contact_preference?: string | null
          created_at?: string | null
          customer_notes?: string | null
          delivery_address_id?: string | null
          delivery_city?: string | null
          delivery_fee?: number
          delivery_instructions?: string | null
          delivery_postal_code?: string | null
          delivery_street?: string | null
          discount?: number | null
          id?: string
          items_summary?: NonNullable<Json>
          order_type?: string
          payment_method?: string
          payment_status?: string
          pickup_time?: string | null
          promo_code?: string | null
          restaurant_id?: string
          scheduled_for?: string
          status?: string
          stripe_receipt_url?: string | null
          stripe_session_id?: string | null
          subtotal?: number
          tax?: number
          tip?: number | null
          total?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_delivery_address_id_fkey"
            columns: ["delivery_address_id"]
            isOneToOne: false
            referencedRelation: "user_addresses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_user_id_fkey"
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
          created_at: string | null
          id: string
          order_id: string | null
          provider: string
          provider_payment_id: string | null
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          order_id?: string | null
          provider: string
          provider_payment_id?: string | null
          status: string
          updated_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          order_id?: string | null
          provider?: string
          provider_payment_id?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      poke_ingredients: {
        Row: {
          created_at: string | null
          id: string
          included: boolean
          ingredient_type: string
          name: string
          price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          included?: boolean
          ingredient_type: string
          name: string
          price?: number
        }
        Update: {
          created_at?: string | null
          id?: string
          included?: boolean
          ingredient_type?: string
          name?: string
          price?: number
        }
        Relationships: []
      }
      popular_products: {
        Row: {
          created_at: string | null
          date: string
          id: string
          order_count: number | null
          product_id: string
          product_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date?: string
          id?: string
          order_count?: number | null
          product_id: string
          product_name: string
        }
        Update: {
          created_at?: string | null
          date?: string
          id?: string
          order_count?: number | null
          product_id?: string
          product_name?: string
        }
        Relationships: []
      }
      product_codes: {
        Row: {
          code: string
          created_at: string
          id: string
          item_description: string | null
          item_name: string
          item_type: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          item_description?: string | null
          item_name: string
          item_type?: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          item_description?: string | null
          item_name?: string
          item_type?: string
        }
        Relationships: []
      }
      product_images_mapping: {
        Row: {
          created_at: string
          id: string
          image_url: string
          product_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          product_name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          product_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          allergens: string[] | null
          category_id: string
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          is_best_seller: boolean | null
          is_extra: boolean
          is_gluten_free: boolean | null
          is_hidden: boolean
          is_new: boolean | null
          is_spicy: boolean | null
          is_vegetarian: boolean | null
          name: string
          pieces: number | null
          prep_time: number | null
          price: number
          required_options: NonNullable<Json>
          restaurant_id: string
          supplements: NonNullable<Json>
          supplements_enabled: boolean
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          allergens?: string[] | null
          category_id: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_best_seller?: boolean | null
          is_extra?: boolean
          is_gluten_free?: boolean | null
          is_hidden?: boolean
          is_new?: boolean | null
          is_spicy?: boolean | null
          is_vegetarian?: boolean | null
          name: string
          pieces?: number | null
          prep_time?: number | null
          price: number
          required_options?: NonNullable<Json>
          restaurant_id: string
          supplements?: NonNullable<Json>
          supplements_enabled?: boolean
          updated_at?: string | null
        }
        Update: {
          allergens?: string[] | null
          category_id?: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_best_seller?: boolean | null
          is_extra?: boolean
          is_gluten_free?: boolean | null
          is_hidden?: boolean
          is_new?: boolean | null
          is_spicy?: boolean | null
          is_vegetarian?: boolean | null
          name?: string
          pieces?: number | null
          prep_time?: number | null
          price?: number
          required_options?: NonNullable<Json>
          restaurant_id?: string
          supplements?: NonNullable<Json>
          supplements_enabled?: boolean
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
        ]
      }
      produits_carte: {
        Row: {
          allergens: string[] | null
          category_id: string
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          is_gluten_free: boolean | null
          is_spicy: boolean | null
          is_vegetarian: boolean | null
          name: string
          pieces: number | null
          prep_time: number | null
          price: number
          source_product_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          allergens?: string[] | null
          category_id: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_gluten_free?: boolean | null
          is_spicy?: boolean | null
          is_vegetarian?: boolean | null
          name: string
          pieces?: number | null
          prep_time?: number | null
          price: number
          source_product_id?: string | null
          updated_at?: string | null
        }
        Update: {
          allergens?: string[] | null
          category_id?: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_gluten_free?: boolean | null
          is_spicy?: boolean | null
          is_vegetarian?: boolean | null
          name?: string
          pieces?: number | null
          prep_time?: number | null
          price?: number
          source_product_id?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string | null
          first_name: string | null
          id: string
          last_name: string | null
          loyalty_points: number | null
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          first_name?: string | null
          id: string
          last_name?: string | null
          loyalty_points?: number | null
          phone?: string | null
        }
        Update: {
          created_at?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          loyalty_points?: number | null
          phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "auth_users_view"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_code_usage: {
        Row: {
          id: string
          promo_code: string
          used_at: string | null
          user_email: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          promo_code: string
          used_at?: string | null
          user_email: string
        }
        Update: {
          id?: string
          promo_code?: string
          used_at?: string | null
          user_email?: string
        }
        Relationships: []
      }
      promotion_codes: {
        Row: {
          applicable_days: number[]
          code: string
          created_at: string
          discount_amount: number | null
          discount_percentage: number
          end_date: string | null
          end_time: string | null
          first_order_only: boolean
          id: string
          is_active: boolean
          max_discount: number | null
          min_order: number
          order_types: string[]
          per_email_limit: number | null
          restaurant_ids: string[]
          start_date: string | null
          start_time: string | null
          updated_at: string
          usage_limit: number | null
          used_count: number
          verification_note: string
        }
        ComputedFields: never
        Insert: {
          applicable_days?: number[]
          code: string
          created_at?: string
          discount_amount?: number | null
          discount_percentage: number
          end_date?: string | null
          end_time?: string | null
          first_order_only?: boolean
          id?: string
          is_active?: boolean
          max_discount?: number | null
          min_order?: number
          order_types?: string[]
          per_email_limit?: number | null
          restaurant_ids?: string[]
          start_date?: string | null
          start_time?: string | null
          updated_at?: string
          usage_limit?: number | null
          used_count?: number
          verification_note?: string
        }
        Update: {
          applicable_days?: number[]
          code?: string
          created_at?: string
          discount_amount?: number | null
          discount_percentage?: number
          end_date?: string | null
          end_time?: string | null
          first_order_only?: boolean
          id?: string
          is_active?: boolean
          max_discount?: number | null
          min_order?: number
          order_types?: string[]
          per_email_limit?: number | null
          restaurant_ids?: string[]
          start_date?: string | null
          start_time?: string | null
          updated_at?: string
          usage_limit?: number | null
          used_count?: number
          verification_note?: string
        }
        Relationships: []
      }
      promotions: {
        Row: {
          applicable_categories: string[] | null
          code: string | null
          created_at: string | null
          description: string
          discount: number
          end_date: string
          id: string
          image_url: string | null
          is_one_time_use: boolean | null
          is_percentage: boolean
          min_order: number | null
          restaurant_id: string
          start_date: string
          title: string
        }
        ComputedFields: never
        Insert: {
          applicable_categories?: string[] | null
          code?: string | null
          created_at?: string | null
          description: string
          discount: number
          end_date: string
          id?: string
          image_url?: string | null
          is_one_time_use?: boolean | null
          is_percentage?: boolean
          min_order?: number | null
          restaurant_id: string
          start_date: string
          title: string
        }
        Update: {
          applicable_categories?: string[] | null
          code?: string | null
          created_at?: string | null
          description?: string
          discount?: number
          end_date?: string
          id?: string
          image_url?: string | null
          is_one_time_use?: boolean | null
          is_percentage?: boolean
          min_order?: number | null
          restaurant_id?: string
          start_date?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "promotions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          created_at: string | null
          id: string
          restaurant_id: string
          subscription_data: NonNullable<Json>
          subscription_endpoint: string | null
          updated_at: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          restaurant_id: string
          subscription_data: NonNullable<Json>
          subscription_endpoint?: never
          updated_at?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          restaurant_id?: string
          subscription_data?: NonNullable<Json>
          subscription_endpoint?: never
          updated_at?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_subscriptions_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "push_subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "auth_users_view"
            referencedColumns: ["id"]
          },
        ]
      }
      push_tokens: {
        Row: {
          created_at: string | null
          id: string
          oneSignalPlayerId: string | null
          platform: string
          token: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          oneSignalPlayerId?: string | null
          platform: string
          token: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          oneSignalPlayerId?: string | null
          platform?: string
          token?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      restaurant_closures: {
        Row: {
          closure_date: string
          created_at: string
          end_time: string | null
          id: string
          is_all_day: boolean
          reason: string | null
          restaurant_id: string
          start_time: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          closure_date: string
          created_at?: string
          end_time?: string | null
          id?: string
          is_all_day?: boolean
          reason?: string | null
          restaurant_id: string
          start_time?: string | null
          updated_at?: string
        }
        Update: {
          closure_date?: string
          created_at?: string
          end_time?: string | null
          id?: string
          is_all_day?: boolean
          reason?: string | null
          restaurant_id?: string
          start_time?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_closures_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_opening_hours: {
        Row: {
          close_time: string
          created_at: string
          day_of_week: number
          id: string
          is_open: boolean
          open_time: string
          restaurant_id: string
          slot_number: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          close_time?: string
          created_at?: string
          day_of_week: number
          id?: string
          is_open?: boolean
          open_time?: string
          restaurant_id: string
          slot_number?: number
          updated_at?: string
        }
        Update: {
          close_time?: string
          created_at?: string
          day_of_week?: number
          id?: string
          is_open?: boolean
          open_time?: string
          restaurant_id?: string
          slot_number?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_opening_hours_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurant_settings_audit: {
        Row: {
          action_type: string
          id: string
          restaurant_id: string
          settings_after: Json | null
          settings_before: Json | null
          timestamp: string | null
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          id?: string
          restaurant_id: string
          settings_after?: Json | null
          settings_before?: Json | null
          timestamp?: string | null
          triggered_by?: string | null
        }
        Update: {
          action_type?: string
          id?: string
          restaurant_id?: string
          settings_after?: Json | null
          settings_before?: Json | null
          timestamp?: string | null
          triggered_by?: string | null
        }
        Relationships: []
      }
      restaurants: {
        Row: {
          address: string | null
          city: string | null
          created_at: string | null
          delivery_phone: string | null
          email: string | null
          id: string
          is_active: boolean
          name: string
          phone: string | null
          postal_code: string | null
          settings: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          delivery_phone?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          phone?: string | null
          postal_code?: string | null
          settings?: Json | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          delivery_phone?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          phone?: string | null
          postal_code?: string | null
          settings?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      restaurants_info: {
        Row: {
          address: string
          city: string
          created_at: string
          display_order: number
          email: string | null
          id: string
          is_active: boolean
          name: string
          phone: string | null
          postal_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          city: string
          created_at?: string
          display_order?: number
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          phone?: string | null
          postal_code: string
          updated_at?: string
        }
        Update: {
          address?: string
          city?: string
          created_at?: string
          display_order?: number
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          phone?: string | null
          postal_code?: string
          updated_at?: string
        }
        Relationships: []
      }
      restaurants_info_hours: {
        Row: {
          close_time: string | null
          created_at: string
          day_of_week: number
          id: string
          is_open: boolean
          open_time: string | null
          restaurant_info_id: string
          slot_number: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          close_time?: string | null
          created_at?: string
          day_of_week: number
          id?: string
          is_open?: boolean
          open_time?: string | null
          restaurant_info_id: string
          slot_number?: number
          updated_at?: string
        }
        Update: {
          close_time?: string | null
          created_at?: string
          day_of_week?: number
          id?: string
          is_open?: boolean
          open_time?: string | null
          restaurant_info_id?: string
          slot_number?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "restaurants_info_hours_restaurant_info_id_fkey"
            columns: ["restaurant_info_id"]
            isOneToOne: false
            referencedRelation: "restaurants_info"
            referencedColumns: ["id"]
          },
        ]
      }
      restaurants_private: {
        Row: {
          address: string | null
          city: string | null
          created_at: string | null
          delivery_phone: string | null
          email: string | null
          id: string
          is_active: boolean
          name: string
          phone: string | null
          postal_code: string | null
          settings: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          delivery_phone?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          phone?: string | null
          postal_code?: string | null
          settings?: Json | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          delivery_phone?: string | null
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          phone?: string | null
          postal_code?: string | null
          settings?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string | null
          id: string
          order_id: string
          rating: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string | null
          id?: string
          order_id: string
          rating: number
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          id?: string
          order_id?: string
          rating?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      special_events: {
        Row: {
          allowed_categories: string[] | null
          banner_description: string | null
          banner_title: string | null
          created_at: string | null
          custom_free_dessert_id: string | null
          delivery_enabled: boolean | null
          event_date: string
          free_desserts_enabled: boolean | null
          id: string
          image_url: string | null
          is_active: boolean | null
          name: string
          pickup_enabled: boolean | null
          preorder_end: string
          preorder_start: string
          restaurant_id: string | null
          restrict_menu_on_event: boolean | null
          slug: string
          time_slots: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          allowed_categories?: string[] | null
          banner_description?: string | null
          banner_title?: string | null
          created_at?: string | null
          custom_free_dessert_id?: string | null
          delivery_enabled?: boolean | null
          event_date: string
          free_desserts_enabled?: boolean | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name: string
          pickup_enabled?: boolean | null
          preorder_end: string
          preorder_start: string
          restaurant_id?: string | null
          restrict_menu_on_event?: boolean | null
          slug: string
          time_slots?: Json | null
          updated_at?: string | null
        }
        Update: {
          allowed_categories?: string[] | null
          banner_description?: string | null
          banner_title?: string | null
          created_at?: string | null
          custom_free_dessert_id?: string | null
          delivery_enabled?: boolean | null
          event_date?: string
          free_desserts_enabled?: boolean | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name?: string
          pickup_enabled?: boolean | null
          preorder_end?: string
          preorder_start?: string
          restaurant_id?: string | null
          restrict_menu_on_event?: boolean | null
          slug?: string
          time_slots?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "special_events_custom_free_dessert_id_fkey"
            columns: ["custom_free_dessert_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "special_events_restaurant_id_fkey"
            columns: ["restaurant_id"]
            isOneToOne: false
            referencedRelation: "restaurants_private"
            referencedColumns: ["id"]
          },
        ]
      }
      sushi_ingredients: {
        Row: {
          created_at: string
          id: string
          included: boolean
          ingredient_type: string
          name: string
          price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          included?: boolean
          ingredient_type?: string
          name: string
          price?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          included?: boolean
          ingredient_type?: string
          name?: string
          price?: number
          updated_at?: string
        }
        Relationships: []
      }
      time_slots: {
        Row: {
          available: boolean
          created_at: string | null
          id: string
          time: string
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          created_at?: string | null
          id?: string
          time: string
        }
        Update: {
          available?: boolean
          created_at?: string | null
          id?: string
          time?: string
        }
        Relationships: []
      }
      user_addresses: {
        Row: {
          additional_info: string | null
          city: string
          created_at: string | null
          id: string
          is_default: boolean
          postal_code: string
          street: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          additional_info?: string | null
          city: string
          created_at?: string | null
          id?: string
          is_default?: boolean
          postal_code: string
          street: string
          user_id: string
        }
        Update: {
          additional_info?: string | null
          city?: string
          created_at?: string | null
          id?: string
          is_default?: boolean
          postal_code?: string
          street?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_addresses_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_promotion_usage: {
        Row: {
          id: string
          order_id: string | null
          promotion_code: string
          used_at: string
          user_email: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          order_id?: string | null
          promotion_code: string
          used_at?: string
          user_email: string
        }
        Update: {
          id?: string
          order_id?: string | null
          promotion_code?: string
          used_at?: string
          user_email?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_promotion_usage_promotion_code_fkey"
            columns: ["promotion_code"]
            isOneToOne: false
            referencedRelation: "promotion_codes"
            referencedColumns: ["code"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["user_role"]
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "auth_users_view"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      auth_users_view: {
        Row: {
          created_at: string | null
          email: string | null
          id: string | null
          last_sign_in_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string | null
          last_sign_in_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string | null
          last_sign_in_at?: string | null
        }
        Relationships: []
      }
      restaurants_sanitized_legacy: {
        Row: {
          address: string | null
          city: string | null
          created_at: string | null
          delivery_phone: string | null
          email: string | null
          id: string | null
          is_active: boolean | null
          name: string | null
          phone: string | null
          postal_code: string | null
          settings: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          delivery_phone?: string | null
          email?: string | null
          id?: string | null
          is_active?: boolean | null
          name?: string | null
          phone?: string | null
          postal_code?: string | null
          settings?: Json | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string | null
          delivery_phone?: string | null
          email?: string | null
          id?: string | null
          is_active?: boolean | null
          name?: string | null
          phone?: string | null
          postal_code?: string | null
          settings?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      check_table_exists: { Args: { table_name: string }; Returns: boolean }
      claim_automatic_print: { Args: { p_order_id: string }; Returns: Json }
      cleanup_old_cart_backups: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      count_table_rows: { Args: { table_name: string }; Returns: number }
      create_admin_user: {
        Args: { admin_email: string; admin_password: string }
        Returns: Json
      }
      decode_items_summary: { Args: { encoded_summary: Json }; Returns: Json }
      delivery_admin_create_code: {
        Args: { p_label: string; p_password: string; p_restaurant_id: string }
        Returns: string
      }
      delivery_get_orders: { Args: { p_token: string }; Returns: Json }
      delivery_login: {
        Args: { p_password: string; p_restaurant_id: string }
        Returns: Json
      }
      delivery_session_restaurant: {
        Args: { p_token: string }
        Returns: string
      }
      delivery_update_status: {
        Args: { p_order_id: string; p_status: string; p_token: string }
        Returns: Json
      }
      generate_product_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_homepage_data: { Args: Record<PropertyKey, never>; Returns: Json }
      get_occupied_slots: {
        Args: { p_end: string; p_restaurant_id: string; p_start: string }
        Returns: {
          order_type: string
          payment_status: string
          scheduled_for: string
        }[]
      }
      get_or_create_product_code:
        | {
            Args: { p_item_name: string; p_item_type?: string }
            Returns: string
          }
        | {
            Args: {
              p_item_description?: string
              p_item_name: string
              p_item_type?: string
            }
            Returns: string
          }
      get_promo_code_usage_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          code: string
          uses: number
        }[]
      }
      has_role: {
        Args: {
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Returns: boolean
      }
      insert_homepage_data: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      is_admin: { Args: { user_id: string }; Returns: boolean }
      is_super_admin: { Args: { user_id: string }; Returns: boolean }
      update_all_products_status: {
        Args: { flag_name: string; flag_value: boolean }
        Returns: undefined
      }
      update_homepage_data: {
        Args: { section_data: Json; section_name: string }
        Returns: undefined
      }
      update_restaurant_settings: {
        Args: { new_settings: Json; restaurant_id: string }
        Returns: undefined
      }
    }
    Enums: {
      user_role:
        | "client"
        | "cuisinier"
        | "livreur"
        | "administrateur"
        | "super_administrateur"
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
      user_role: [
        "client",
        "cuisinier",
        "livreur",
        "administrateur",
        "super_administrateur",
      ],
    },
  },
} as const
