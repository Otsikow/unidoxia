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
      agent_agreements: {
        Row: {
          agent_id: string | null
          agreement_version: string
          business_address: string
          business_name: string | null
          company_registration_number: string | null
          confirmed_authority: boolean
          confirmed_read: boolean
          consented_verification: boolean
          country_of_operation: string
          created_at: string
          electronic_signature: string
          email: string
          expires_at: string
          full_legal_name: string
          id: string
          identification_number: string | null
          pdf_sent_at: string | null
          phone: string
          position_title: string | null
          profile_id: string
          representative_name: string | null
          signed_at: string
          tenant_id: string
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          agreement_version?: string
          business_address: string
          business_name?: string | null
          company_registration_number?: string | null
          confirmed_authority?: boolean
          confirmed_read?: boolean
          consented_verification?: boolean
          country_of_operation: string
          created_at?: string
          electronic_signature: string
          email: string
          expires_at?: string
          full_legal_name: string
          id?: string
          identification_number?: string | null
          pdf_sent_at?: string | null
          phone: string
          position_title?: string | null
          profile_id: string
          representative_name?: string | null
          signed_at?: string
          tenant_id: string
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          agent_id?: string | null
          agreement_version?: string
          business_address?: string
          business_name?: string | null
          company_registration_number?: string | null
          confirmed_authority?: boolean
          confirmed_read?: boolean
          consented_verification?: boolean
          country_of_operation?: string
          created_at?: string
          electronic_signature?: string
          email?: string
          expires_at?: string
          full_legal_name?: string
          id?: string
          identification_number?: string | null
          pdf_sent_at?: string | null
          phone?: string
          position_title?: string | null
          profile_id?: string
          representative_name?: string | null
          signed_at?: string
          tenant_id?: string
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_agreements_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_agreements_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_agreements_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_agreements_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_student_links: {
        Row: {
          agent_id: string
          application_count: number | null
          created_at: string | null
          id: string
          notes: string | null
          status: string | null
          student_id: string
          tenant_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          application_count?: number | null
          created_at?: string | null
          id?: string
          notes?: string | null
          status?: string | null
          student_id: string
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          agent_id?: string
          application_count?: number | null
          created_at?: string | null
          id?: string
          notes?: string | null
          status?: string | null
          student_id?: string
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_student_links_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agent_student_links_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      agents: {
        Row: {
          active: boolean | null
          commission_rate_l1: number | null
          commission_rate_l2: number | null
          company_name: string | null
          created_at: string | null
          id: string
          parent_agent_id: string | null
          payout_account: Json | null
          profile_id: string
          tenant_id: string
          updated_at: string | null
          verification_document_url: string | null
          verification_status: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          commission_rate_l1?: number | null
          commission_rate_l2?: number | null
          company_name?: string | null
          created_at?: string | null
          id?: string
          parent_agent_id?: string | null
          payout_account?: Json | null
          profile_id: string
          tenant_id: string
          updated_at?: string | null
          verification_document_url?: string | null
          verification_status?: string | null
        }
        Update: {
          active?: boolean | null
          commission_rate_l1?: number | null
          commission_rate_l2?: number | null
          company_name?: string | null
          created_at?: string | null
          id?: string
          parent_agent_id?: string | null
          payout_account?: Json | null
          profile_id?: string
          tenant_id?: string
          updated_at?: string | null
          verification_document_url?: string | null
          verification_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agents_parent_agent_id_fkey"
            columns: ["parent_agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agents_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agents_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agents_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      analytics_events: {
        Row: {
          created_at: string
          event_data: Json | null
          event_name: string | null
          event_type: string
          id: string
          ip_address: unknown
          page_url: string | null
          referrer: string | null
          session_id: string | null
          tenant_id: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_data?: Json | null
          event_name?: string | null
          event_type: string
          id?: string
          ip_address?: unknown
          page_url?: string | null
          referrer?: string | null
          session_id?: string | null
          tenant_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_data?: Json | null
          event_name?: string | null
          event_type?: string
          id?: string
          ip_address?: unknown
          page_url?: string | null
          referrer?: string | null
          session_id?: string | null
          tenant_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_events_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analytics_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      application_documents: {
        Row: {
          application_id: string
          created_at: string | null
          document_type: Database["public"]["Enums"]["document_type"]
          file_size: number
          id: string
          mime_type: string
          storage_path: string
          uploaded_at: string | null
          verification_notes: string | null
          verified: boolean | null
          verifier_id: string | null
          version: number | null
        }
        ComputedFields: never
        Insert: {
          application_id: string
          created_at?: string | null
          document_type: Database["public"]["Enums"]["document_type"]
          file_size: number
          id?: string
          mime_type: string
          storage_path: string
          uploaded_at?: string | null
          verification_notes?: string | null
          verified?: boolean | null
          verifier_id?: string | null
          version?: number | null
        }
        Update: {
          application_id?: string
          created_at?: string | null
          document_type?: Database["public"]["Enums"]["document_type"]
          file_size?: number
          id?: string
          mime_type?: string
          storage_path?: string
          uploaded_at?: string | null
          verification_notes?: string | null
          verified?: boolean | null
          verifier_id?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "application_documents_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "application_documents_verifier_id_fkey"
            columns: ["verifier_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "application_documents_verifier_id_fkey"
            columns: ["verifier_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      application_drafts: {
        Row: {
          created_at: string
          form_data: NonNullable<Json>
          id: string
          last_step: number | null
          program_id: string | null
          student_id: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          form_data?: NonNullable<Json>
          id?: string
          last_step?: number | null
          program_id?: string | null
          student_id: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          form_data?: NonNullable<Json>
          id?: string
          last_step?: number | null
          program_id?: string | null
          student_id?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_drafts_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "application_drafts_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
          {
            foreignKeyName: "application_drafts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      application_profile_gate_overrides: {
        Row: {
          application_id: string
          created_at: string
          id: string
          overridden_by: string | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          created_at?: string
          id?: string
          overridden_by?: string | null
          reason: string
        }
        Update: {
          application_id?: string
          created_at?: string
          id?: string
          overridden_by?: string | null
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_profile_gate_overrides_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      application_reviews: {
        Row: {
          application_id: string
          created_at: string
          decision: string | null
          feedback: Json | null
          id: string
          reviewer_id: string | null
          scores: Json | null
          stage: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          created_at?: string
          decision?: string | null
          feedback?: Json | null
          id?: string
          reviewer_id?: string | null
          scores?: Json | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Update: {
          application_id?: string
          created_at?: string
          decision?: string | null
          feedback?: Json | null
          id?: string
          reviewer_id?: string | null
          scores?: Json | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_reviews_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "application_reviews_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "application_reviews_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      application_sharing_authorisations: {
        Row: {
          authorised_at: string
          authorised_by: string
          id: string
          student_id: string
          withdrawn_at: string | null
          withdrawn_by: string | null
          wording_version: string
        }
        ComputedFields: never
        Insert: {
          authorised_at?: string
          authorised_by: string
          id?: string
          student_id: string
          withdrawn_at?: string | null
          withdrawn_by?: string | null
          wording_version: string
        }
        Update: {
          authorised_at?: string
          authorised_by?: string
          id?: string
          student_id?: string
          withdrawn_at?: string | null
          withdrawn_by?: string | null
          wording_version?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_sharing_authorisations_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          agent_id: string | null
          app_number: string | null
          coursefinder_gate_exempt: boolean
          created_at: string | null
          decision_json: Json | null
          fees_json: Json | null
          id: string
          intake_id: string | null
          intake_month: number
          intake_year: number
          internal_notes: string | null
          notes: string | null
          program_id: string
          risk_flags_json: Json | null
          status: Database["public"]["Enums"]["application_status"] | null
          student_id: string
          submission_channel: string | null
          submitted_at: string | null
          tenant_id: string
          timeline_json: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          app_number?: string | null
          coursefinder_gate_exempt?: boolean
          created_at?: string | null
          decision_json?: Json | null
          fees_json?: Json | null
          id?: string
          intake_id?: string | null
          intake_month: number
          intake_year: number
          internal_notes?: string | null
          notes?: string | null
          program_id: string
          risk_flags_json?: Json | null
          status?: Database["public"]["Enums"]["application_status"] | null
          student_id: string
          submission_channel?: string | null
          submitted_at?: string | null
          tenant_id: string
          timeline_json?: Json | null
          updated_at?: string | null
        }
        Update: {
          agent_id?: string | null
          app_number?: string | null
          coursefinder_gate_exempt?: boolean
          created_at?: string | null
          decision_json?: Json | null
          fees_json?: Json | null
          id?: string
          intake_id?: string | null
          intake_month?: number
          intake_year?: number
          internal_notes?: string | null
          notes?: string | null
          program_id?: string
          risk_flags_json?: Json | null
          status?: Database["public"]["Enums"]["application_status"] | null
          student_id?: string
          submission_channel?: string | null
          submitted_at?: string | null
          tenant_id?: string
          timeline_json?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "applications_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_intake_id_fkey"
            columns: ["intake_id"]
            isOneToOne: false
            referencedRelation: "intakes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
          {
            foreignKeyName: "applications_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      attributions: {
        Row: {
          campaign: string | null
          created_at: string | null
          id: string
          landing_page: string | null
          medium: string | null
          referral_id: string | null
          source: string | null
          student_id: string
          tenant_id: string
          touch: string | null
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          created_at?: string | null
          id?: string
          landing_page?: string | null
          medium?: string | null
          referral_id?: string | null
          source?: string | null
          student_id: string
          tenant_id: string
          touch?: string | null
        }
        Update: {
          campaign?: string | null
          created_at?: string | null
          id?: string
          landing_page?: string | null
          medium?: string | null
          referral_id?: string | null
          source?: string | null
          student_id?: string
          tenant_id?: string
          touch?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "attributions_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "referrals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attributions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attributions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          changes: Json | null
          created_at: string | null
          entity: string
          entity_id: string | null
          id: string
          ip_address: unknown
          tenant_id: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          changes?: Json | null
          created_at?: string | null
          entity: string
          entity_id?: string | null
          id?: string
          ip_address?: unknown
          tenant_id: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          changes?: Json | null
          created_at?: string | null
          entity?: string
          entity_id?: string | null
          id?: string
          ip_address?: unknown
          tenant_id?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          author_id: string
          content_html: string | null
          content_md: string | null
          cover_image_url: string | null
          created_at: string | null
          excerpt: string | null
          featured: boolean | null
          id: string
          likes_count: number | null
          published_at: string | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          status: string
          tags: string[] | null
          tenant_id: string
          title: string
          updated_at: string | null
          views_count: number | null
        }
        ComputedFields: never
        Insert: {
          author_id: string
          content_html?: string | null
          content_md?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          excerpt?: string | null
          featured?: boolean | null
          id?: string
          likes_count?: number | null
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          status?: string
          tags?: string[] | null
          tenant_id: string
          title: string
          updated_at?: string | null
          views_count?: number | null
        }
        Update: {
          author_id?: string
          content_html?: string | null
          content_md?: string | null
          cover_image_url?: string | null
          created_at?: string | null
          excerpt?: string | null
          featured?: boolean | null
          id?: string
          likes_count?: number | null
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          status?: string
          tags?: string[] | null
          tenant_id?: string
          title?: string
          updated_at?: string | null
          views_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_posts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      broadcast_logs: {
        Row: {
          broadcast_id: string | null
          channel: string
          created_at: string
          error_message: string | null
          id: string
          provider_message_id: string | null
          recipient_id: string | null
          status: string
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          broadcast_id?: string | null
          channel: string
          created_at?: string
          error_message?: string | null
          id?: string
          provider_message_id?: string | null
          recipient_id?: string | null
          status: string
          tenant_id: string
        }
        Update: {
          broadcast_id?: string | null
          channel?: string
          created_at?: string
          error_message?: string | null
          id?: string
          provider_message_id?: string | null
          recipient_id?: string | null
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "broadcast_logs_broadcast_id_fkey"
            columns: ["broadcast_id"]
            isOneToOne: false
            referencedRelation: "broadcasts"
            referencedColumns: ["id"]
          },
        ]
      }
      broadcast_recipients: {
        Row: {
          broadcast_id: string
          created_at: string
          email: string | null
          email_status: string
          id: string
          phone: string | null
          recipient_id: string | null
          tenant_id: string
          updated_at: string
          user_type: string | null
          whatsapp_consent: boolean
          whatsapp_status: string
        }
        ComputedFields: never
        Insert: {
          broadcast_id: string
          created_at?: string
          email?: string | null
          email_status?: string
          id?: string
          phone?: string | null
          recipient_id?: string | null
          tenant_id: string
          updated_at?: string
          user_type?: string | null
          whatsapp_consent?: boolean
          whatsapp_status?: string
        }
        Update: {
          broadcast_id?: string
          created_at?: string
          email?: string | null
          email_status?: string
          id?: string
          phone?: string | null
          recipient_id?: string | null
          tenant_id?: string
          updated_at?: string
          user_type?: string | null
          whatsapp_consent?: boolean
          whatsapp_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "broadcast_recipients_broadcast_id_fkey"
            columns: ["broadcast_id"]
            isOneToOne: false
            referencedRelation: "broadcasts"
            referencedColumns: ["id"]
          },
        ]
      }
      broadcast_templates: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          subject: string | null
          tenant_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          subject?: string | null
          tenant_id: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          subject?: string | null
          tenant_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      broadcasts: {
        Row: {
          attachments_json: NonNullable<Json>
          created_at: string
          created_by: string | null
          cta_label: string | null
          cta_url: string | null
          filter_json: NonNullable<Json>
          headline: string | null
          id: string
          message_body: string
          recipient_type: string
          scheduled_for: string | null
          send_email: boolean
          send_whatsapp: boolean
          sent_at: string | null
          status: string
          subject: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachments_json?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          cta_label?: string | null
          cta_url?: string | null
          filter_json?: NonNullable<Json>
          headline?: string | null
          id?: string
          message_body: string
          recipient_type: string
          scheduled_for?: string | null
          send_email?: boolean
          send_whatsapp?: boolean
          sent_at?: string | null
          status?: string
          subject?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          attachments_json?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          cta_label?: string | null
          cta_url?: string | null
          filter_json?: NonNullable<Json>
          headline?: string | null
          id?: string
          message_body?: string
          recipient_type?: string
          scheduled_for?: string | null
          send_email?: boolean
          send_whatsapp?: boolean
          sent_at?: string | null
          status?: string
          subject?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      cas_loa: {
        Row: {
          application_id: string
          cas_number: string | null
          created_at: string | null
          file_url: string
          id: string
          issue_date: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          cas_number?: string | null
          created_at?: string | null
          file_url: string
          id?: string
          issue_date: string
        }
        Update: {
          application_id?: string
          cas_number?: string | null
          created_at?: string | null
          file_url?: string
          id?: string
          issue_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "cas_loa_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: true
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      catalogue_change_proposals: {
        Row: {
          created_at: string
          detected_at: string
          evidence: NonNullable<Json>
          id: string
          program_id: string | null
          proposed_changes: NonNullable<Json>
          reviewed_at: string | null
          reviewed_by: string | null
          source_url: string
          status: string
          university_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_at?: string
          evidence?: NonNullable<Json>
          id?: string
          program_id?: string | null
          proposed_changes: NonNullable<Json>
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_url: string
          status?: string
          university_id: string
        }
        Update: {
          created_at?: string
          detected_at?: string
          evidence?: NonNullable<Json>
          id?: string
          program_id?: string | null
          proposed_changes?: NonNullable<Json>
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_url?: string
          status?: string
          university_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalogue_change_proposals_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalogue_change_proposals_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
          {
            foreignKeyName: "catalogue_change_proposals_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalogue_change_proposals_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalogue_change_proposals_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "catalogue_change_proposals_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      catalogue_import_items: {
        Row: {
          action: string
          changed_fields: string[]
          created_at: string
          error_message: string | null
          id: string
          import_run_id: string
          payload: NonNullable<Json>
          program_id: string | null
          source_key: string
          source_url: string
          warnings: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_fields?: string[]
          created_at?: string
          error_message?: string | null
          id?: string
          import_run_id: string
          payload?: NonNullable<Json>
          program_id?: string | null
          source_key: string
          source_url: string
          warnings?: NonNullable<Json>
        }
        Update: {
          action?: string
          changed_fields?: string[]
          created_at?: string
          error_message?: string | null
          id?: string
          import_run_id?: string
          payload?: NonNullable<Json>
          program_id?: string | null
          source_key?: string
          source_url?: string
          warnings?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "catalogue_import_items_import_run_id_fkey"
            columns: ["import_run_id"]
            isOneToOne: false
            referencedRelation: "catalogue_import_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalogue_import_items_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalogue_import_items_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
        ]
      }
      catalogue_import_runs: {
        Row: {
          archived_candidate_count: number
          completed_at: string | null
          created_by: string | null
          created_count: number
          discovered_count: number
          failed_count: number
          id: string
          mode: string
          source_url: string
          started_at: string
          status: string
          summary: NonNullable<Json>
          unchanged_count: number
          university_id: string
          updated_count: number
        }
        ComputedFields: never
        Insert: {
          archived_candidate_count?: number
          completed_at?: string | null
          created_by?: string | null
          created_count?: number
          discovered_count?: number
          failed_count?: number
          id?: string
          mode: string
          source_url: string
          started_at?: string
          status?: string
          summary?: NonNullable<Json>
          unchanged_count?: number
          university_id: string
          updated_count?: number
        }
        Update: {
          archived_candidate_count?: number
          completed_at?: string | null
          created_by?: string | null
          created_count?: number
          discovered_count?: number
          failed_count?: number
          id?: string
          mode?: string
          source_url?: string
          started_at?: string
          status?: string
          summary?: NonNullable<Json>
          unchanged_count?: number
          university_id?: string
          updated_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "catalogue_import_runs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalogue_import_runs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalogue_import_runs_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "catalogue_import_runs_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      catalogue_sources: {
        Row: {
          content_fingerprint: string | null
          created_at: string
          error_message: string | null
          http_status: number | null
          id: string
          last_checked_at: string
          last_success_at: string | null
          program_id: string | null
          source_kind: string
          source_priority: number
          source_url: string
          university_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_fingerprint?: string | null
          created_at?: string
          error_message?: string | null
          http_status?: number | null
          id?: string
          last_checked_at: string
          last_success_at?: string | null
          program_id?: string | null
          source_kind: string
          source_priority?: number
          source_url: string
          university_id: string
          updated_at?: string
        }
        Update: {
          content_fingerprint?: string | null
          created_at?: string
          error_message?: string | null
          http_status?: number | null
          id?: string
          last_checked_at?: string
          last_success_at?: string | null
          program_id?: string | null
          source_kind?: string
          source_priority?: number
          source_url?: string
          university_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalogue_sources_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "catalogue_sources_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
          {
            foreignKeyName: "catalogue_sources_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "catalogue_sources_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      commissions: {
        Row: {
          agent_id: string
          amount_cents: number
          application_id: string
          approved_at: string | null
          created_at: string | null
          currency: string | null
          id: string
          level: number
          notes: string | null
          paid_at: string | null
          rate_percent: number
          status: Database["public"]["Enums"]["commission_status"] | null
          tenant_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          amount_cents: number
          application_id: string
          approved_at?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          level: number
          notes?: string | null
          paid_at?: string | null
          rate_percent: number
          status?: Database["public"]["Enums"]["commission_status"] | null
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          agent_id?: string
          amount_cents?: number
          application_id?: string
          approved_at?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          level?: number
          notes?: string | null
          paid_at?: string | null
          rate_percent?: number
          status?: Database["public"]["Enums"]["commission_status"] | null
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commissions_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_messages: {
        Row: {
          attachments: Json | null
          content: string
          conversation_id: string
          created_at: string
          deleted_at: string | null
          edited_at: string | null
          id: string
          message_type: string
          metadata: Json | null
          read_by: string[] | null
          reply_to_id: string | null
          sender_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          content: string
          conversation_id: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          id?: string
          message_type?: string
          metadata?: Json | null
          read_by?: string[] | null
          reply_to_id?: string | null
          sender_id: string
          updated_at?: string
        }
        Update: {
          attachments?: Json | null
          content?: string
          conversation_id?: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          id?: string
          message_type?: string
          metadata?: Json | null
          read_by?: string[] | null
          reply_to_id?: string | null
          sender_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "conversation_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_messages_sender_profile_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_messages_sender_profile_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_participants: {
        Row: {
          conversation_id: string
          id: string
          joined_at: string
          last_read_at: string | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          role?: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          joined_at?: string
          last_read_at?: string | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          avatar_url: string | null
          created_at: string
          created_by: string | null
          id: string
          is_group: boolean
          last_message_at: string | null
          metadata: Json | null
          tenant_id: string
          title: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_group?: boolean
          last_message_at?: string | null
          metadata?: Json | null
          tenant_id: string
          title?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_group?: boolean
          last_message_at?: string | null
          metadata?: Json | null
          tenant_id?: string
          title?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      document_requests: {
        Row: {
          created_at: string | null
          description: string | null
          document_type: string
          document_url: string | null
          due_date: string | null
          file_url: string | null
          id: string
          notes: string | null
          request_type: string | null
          requested_at: string | null
          requested_by: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string | null
          storage_path: string | null
          student_id: string
          submitted_at: string | null
          tenant_id: string
          updated_at: string | null
          uploaded_file_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          document_type: string
          document_url?: string | null
          due_date?: string | null
          file_url?: string | null
          id?: string
          notes?: string | null
          request_type?: string | null
          requested_at?: string | null
          requested_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          storage_path?: string | null
          student_id: string
          submitted_at?: string | null
          tenant_id: string
          updated_at?: string | null
          uploaded_file_url?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          document_type?: string
          document_url?: string | null
          due_date?: string | null
          file_url?: string | null
          id?: string
          notes?: string | null
          request_type?: string | null
          requested_at?: string | null
          requested_by?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          storage_path?: string | null
          student_id?: string
          submitted_at?: string | null
          tenant_id?: string
          updated_at?: string | null
          uploaded_file_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "document_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_requests_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_requests_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      education_records: {
        Row: {
          certificate_url: string | null
          city: string | null
          country: string
          created_at: string | null
          degree_title: string | null
          end_date: string | null
          final_grade: string | null
          gpa: number | null
          grade_scale: string | null
          id: string
          institution_name: string
          language_of_instruction: string | null
          level: string
          start_date: string
          state_region: string | null
          student_id: string
          transcript_url: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          certificate_url?: string | null
          city?: string | null
          country: string
          created_at?: string | null
          degree_title?: string | null
          end_date?: string | null
          final_grade?: string | null
          gpa?: number | null
          grade_scale?: string | null
          id?: string
          institution_name: string
          language_of_instruction?: string | null
          level: string
          start_date: string
          state_region?: string | null
          student_id: string
          transcript_url?: string | null
          updated_at?: string | null
        }
        Update: {
          certificate_url?: string | null
          city?: string | null
          country?: string
          created_at?: string | null
          degree_title?: string | null
          end_date?: string | null
          final_grade?: string | null
          gpa?: number | null
          grade_scale?: string | null
          id?: string
          institution_name?: string
          language_of_instruction?: string | null
          level?: string
          start_date?: string
          state_region?: string | null
          student_id?: string
          transcript_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "education_records_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      feature_flags: {
        Row: {
          created_at: string | null
          description: string | null
          enabled: boolean | null
          flag_key: string
          id: string
          tenant_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          enabled?: boolean | null
          flag_key: string
          id?: string
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          enabled?: boolean | null
          flag_key?: string
          id?: string
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "feature_flags_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      intake_calendars: {
        Row: {
          created_at: string | null
          deadline_date: string
          id: string
          intake_month: number
          intake_year: number
          program_id: string | null
          tenant_id: string
          university_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          deadline_date: string
          id?: string
          intake_month: number
          intake_year: number
          program_id?: string | null
          tenant_id: string
          university_id: string
        }
        Update: {
          created_at?: string | null
          deadline_date?: string
          id?: string
          intake_month?: number
          intake_year?: number
          program_id?: string | null
          tenant_id?: string
          university_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "intake_calendars_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_calendars_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
          {
            foreignKeyName: "intake_calendars_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_calendars_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "intake_calendars_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      intakes: {
        Row: {
          app_deadline: string
          created_at: string | null
          id: string
          program_id: string
          seats_available: number | null
          seats_json: Json | null
          start_date: string
          term: string
          updated_at: string | null
          visa_cutoff_date: string | null
        }
        ComputedFields: never
        Insert: {
          app_deadline: string
          created_at?: string | null
          id?: string
          program_id: string
          seats_available?: number | null
          seats_json?: Json | null
          start_date: string
          term: string
          updated_at?: string | null
          visa_cutoff_date?: string | null
        }
        Update: {
          app_deadline?: string
          created_at?: string | null
          id?: string
          program_id?: string
          seats_available?: number | null
          seats_json?: Json | null
          start_date?: string
          term?: string
          updated_at?: string | null
          visa_cutoff_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "intakes_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intakes_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
        ]
      }
      message_receipts: {
        Row: {
          created_at: string
          id: string
          message_id: string
          read_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_id: string
          read_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message_id?: string
          read_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_receipts_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "conversation_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_receipts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_receipts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          application_id: string
          attachments: Json | null
          body: string
          created_at: string | null
          id: string
          message_type: Database["public"]["Enums"]["message_type"] | null
          read_by: string[] | null
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          attachments?: Json | null
          body: string
          created_at?: string | null
          id?: string
          message_type?: Database["public"]["Enums"]["message_type"] | null
          read_by?: string[] | null
          sender_id: string
        }
        Update: {
          application_id?: string
          attachments?: Json | null
          body?: string
          created_at?: string | null
          id?: string
          message_type?: Database["public"]["Enums"]["message_type"] | null
          read_by?: string[] | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          action_url: string | null
          content: string
          created_at: string | null
          id: string
          metadata: Json | null
          read: boolean | null
          tenant_id: string
          title: string
          type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_url?: string | null
          content: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          read?: boolean | null
          tenant_id: string
          title: string
          type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          action_url?: string | null
          content?: string
          created_at?: string | null
          id?: string
          metadata?: Json | null
          read?: boolean | null
          tenant_id?: string
          title?: string
          type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications_backup: {
        Row: {
          body: string | null
          channel: Database["public"]["Enums"]["notification_channel"] | null
          created_at: string | null
          id: string | null
          payload: Json | null
          read_at: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["notification_status"] | null
          subject: string | null
          template_key: string | null
          tenant_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          channel?: Database["public"]["Enums"]["notification_channel"] | null
          created_at?: string | null
          id?: string | null
          payload?: Json | null
          read_at?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["notification_status"] | null
          subject?: string | null
          template_key?: string | null
          tenant_id?: string | null
          user_id?: string | null
        }
        Update: {
          body?: string | null
          channel?: Database["public"]["Enums"]["notification_channel"] | null
          created_at?: string | null
          id?: string | null
          payload?: Json | null
          read_at?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["notification_status"] | null
          subject?: string | null
          template_key?: string | null
          tenant_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      offers: {
        Row: {
          accepted: boolean | null
          accepted_at: string | null
          application_id: string
          conditions: Json | null
          created_at: string | null
          expiry_date: string | null
          id: string
          letter_url: string
          offer_type: Database["public"]["Enums"]["offer_type"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          accepted?: boolean | null
          accepted_at?: string | null
          application_id: string
          conditions?: Json | null
          created_at?: string | null
          expiry_date?: string | null
          id?: string
          letter_url: string
          offer_type: Database["public"]["Enums"]["offer_type"]
          updated_at?: string | null
        }
        Update: {
          accepted?: boolean | null
          accepted_at?: string | null
          application_id?: string
          conditions?: Json | null
          created_at?: string | null
          expiry_date?: string | null
          id?: string
          letter_url?: string
          offer_type?: Database["public"]["Enums"]["offer_type"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "offers_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      partnership_applications: {
        Row: {
          accreditation_document_url: string | null
          additional_documents: Json | null
          address: string
          brochure_document_url: string | null
          city: string
          country: string
          created_at: string | null
          id: string
          partnership_terms: string | null
          primary_contact_email: string
          primary_contact_name: string
          primary_contact_phone: string | null
          primary_contact_position: string | null
          programs_offered: NonNullable<Json>
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          target_student_demographics: string | null
          tenant_id: string
          terms_accepted: boolean
          terms_accepted_at: string | null
          university_name: string
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          accreditation_document_url?: string | null
          additional_documents?: Json | null
          address: string
          brochure_document_url?: string | null
          city: string
          country: string
          created_at?: string | null
          id?: string
          partnership_terms?: string | null
          primary_contact_email: string
          primary_contact_name: string
          primary_contact_phone?: string | null
          primary_contact_position?: string | null
          programs_offered?: NonNullable<Json>
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          target_student_demographics?: string | null
          tenant_id: string
          terms_accepted?: boolean
          terms_accepted_at?: string | null
          university_name: string
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          accreditation_document_url?: string | null
          additional_documents?: Json | null
          address?: string
          brochure_document_url?: string | null
          city?: string
          country?: string
          created_at?: string | null
          id?: string
          partnership_terms?: string | null
          primary_contact_email?: string
          primary_contact_name?: string
          primary_contact_phone?: string | null
          primary_contact_position?: string | null
          programs_offered?: NonNullable<Json>
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          target_student_demographics?: string | null
          tenant_id?: string
          terms_accepted?: boolean
          terms_accepted_at?: string | null
          university_name?: string
          updated_at?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partnership_applications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount_cents: number
          application_id: string | null
          created_at: string | null
          currency: string | null
          id: string
          metadata: Json | null
          purpose: Database["public"]["Enums"]["payment_purpose"]
          receipt_url: string | null
          start_work_requested: boolean | null
          start_work_requested_at: string | null
          start_work_wording_version: string | null
          status: Database["public"]["Enums"]["payment_status"] | null
          stripe_payment_intent: string | null
          tenant_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          application_id?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          metadata?: Json | null
          purpose: Database["public"]["Enums"]["payment_purpose"]
          receipt_url?: string | null
          start_work_requested?: boolean | null
          start_work_requested_at?: string | null
          start_work_wording_version?: string | null
          status?: Database["public"]["Enums"]["payment_status"] | null
          stripe_payment_intent?: string | null
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          amount_cents?: number
          application_id?: string | null
          created_at?: string | null
          currency?: string | null
          id?: string
          metadata?: Json | null
          purpose?: Database["public"]["Enums"]["payment_purpose"]
          receipt_url?: string | null
          start_work_requested?: boolean | null
          start_work_requested_at?: string | null
          start_work_wording_version?: string | null
          status?: Database["public"]["Enums"]["payment_status"] | null
          stripe_payment_intent?: string | null
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          active: boolean | null
          avatar_url: string | null
          country: string | null
          created_at: string | null
          email: string
          full_name: string
          id: string
          locale: string | null
          onboarded: boolean | null
          phone: string | null
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          timezone: string | null
          updated_at: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          avatar_url?: string | null
          country?: string | null
          created_at?: string | null
          email: string
          full_name: string
          id: string
          locale?: string | null
          onboarded?: boolean | null
          phone?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          timezone?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          active?: boolean | null
          avatar_url?: string | null
          country?: string | null
          created_at?: string | null
          email?: string
          full_name?: string
          id?: string
          locale?: string | null
          onboarded?: boolean | null
          phone?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          tenant_id?: string
          timezone?: string | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      program_comparison_profiles: {
        Row: {
          academic_summary: string | null
          academic_year: string | null
          application_fee: number | null
          application_fee_waived: boolean | null
          created_at: string
          currency: string | null
          english_summary: string | null
          estimated_first_year_cost: number | null
          ielts_alternatives_accepted: boolean | null
          ielts_score: number | null
          initial_deposit: number | null
          international_student_eligible: boolean | null
          last_verified_at: string | null
          minimum_gpa: number | null
          no_ielts_pathway: boolean | null
          payment_plan_summary: string | null
          program_id: string
          review_due_at: string | null
          scholarship_available: boolean | null
          scholarship_maximum: number | null
          scholarship_minimum: number | null
          source_url: string | null
          tuition_amount: number | null
          tuition_per_year: number | null
          updated_at: string
          verification_status: string
          visa_document_type: string | null
        }
        ComputedFields: never
        Insert: {
          academic_summary?: string | null
          academic_year?: string | null
          application_fee?: number | null
          application_fee_waived?: boolean | null
          created_at?: string
          currency?: string | null
          english_summary?: string | null
          estimated_first_year_cost?: number | null
          ielts_alternatives_accepted?: boolean | null
          ielts_score?: number | null
          initial_deposit?: number | null
          international_student_eligible?: boolean | null
          last_verified_at?: string | null
          minimum_gpa?: number | null
          no_ielts_pathway?: boolean | null
          payment_plan_summary?: string | null
          program_id: string
          review_due_at?: string | null
          scholarship_available?: boolean | null
          scholarship_maximum?: number | null
          scholarship_minimum?: number | null
          source_url?: string | null
          tuition_amount?: number | null
          tuition_per_year?: number | null
          updated_at?: string
          verification_status?: string
          visa_document_type?: string | null
        }
        Update: {
          academic_summary?: string | null
          academic_year?: string | null
          application_fee?: number | null
          application_fee_waived?: boolean | null
          created_at?: string
          currency?: string | null
          english_summary?: string | null
          estimated_first_year_cost?: number | null
          ielts_alternatives_accepted?: boolean | null
          ielts_score?: number | null
          initial_deposit?: number | null
          international_student_eligible?: boolean | null
          last_verified_at?: string | null
          minimum_gpa?: number | null
          no_ielts_pathway?: boolean | null
          payment_plan_summary?: string | null
          program_id?: string
          review_due_at?: string | null
          scholarship_available?: boolean | null
          scholarship_maximum?: number | null
          scholarship_minimum?: number | null
          source_url?: string | null
          tuition_amount?: number | null
          tuition_per_year?: number | null
          updated_at?: string
          verification_status?: string
          visa_document_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "program_comparison_profiles_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: true
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_comparison_profiles_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: true
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
        ]
      }
      program_fees: {
        Row: {
          amount: number | null
          applicant_type: string
          created_at: string
          currency: string
          fee_basis: string | null
          fee_year: string
          id: string
          last_checked_at: string
          mandatory_charges: NonNullable<Json>
          placement_year_amount: number | null
          program_id: string
          resolution_status: string
          source_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          applicant_type?: string
          created_at?: string
          currency?: string
          fee_basis?: string | null
          fee_year: string
          id?: string
          last_checked_at: string
          mandatory_charges?: NonNullable<Json>
          placement_year_amount?: number | null
          program_id: string
          resolution_status?: string
          source_url: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          applicant_type?: string
          created_at?: string
          currency?: string
          fee_basis?: string | null
          fee_year?: string
          id?: string
          last_checked_at?: string
          mandatory_charges?: NonNullable<Json>
          placement_year_amount?: number | null
          program_id?: string
          resolution_status?: string
          source_url?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_fees_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_fees_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
        ]
      }
      program_intakes: {
        Row: {
          application_deadline: string | null
          created_at: string
          id: string
          intake_month: number
          intake_year: number
          last_checked_at: string
          program_id: string
          source_url: string
          status: string
          updated_at: string
          verification_state: string
        }
        ComputedFields: never
        Insert: {
          application_deadline?: string | null
          created_at?: string
          id?: string
          intake_month: number
          intake_year: number
          last_checked_at: string
          program_id: string
          source_url: string
          status?: string
          updated_at?: string
          verification_state?: string
        }
        Update: {
          application_deadline?: string | null
          created_at?: string
          id?: string
          intake_month?: number
          intake_year?: number
          last_checked_at?: string
          program_id?: string
          source_url?: string
          status?: string
          updated_at?: string
          verification_state?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_intakes_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_intakes_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
        ]
      }
      programs: {
        Row: {
          academic_year: string | null
          accreditation: string | null
          active: boolean | null
          app_fee: number | null
          application_details: NonNullable<Json>
          attendance: string | null
          campus: string | null
          career_outcomes: string | null
          catalogue_status: string
          course_code: string | null
          created_at: string | null
          data_status: string
          delivery_type: string | null
          description: string | null
          discipline: string
          docs_required_json: Json | null
          duration_months: number | null
          english_requirements: NonNullable<Json>
          entry_requirements: Json | null
          faculty: string | null
          fee_basis: string | null
          fee_year: string | null
          id: string
          ielts_overall: number | null
          intake_months: number[] | null
          international_fee_verified: boolean
          last_imported_at: string | null
          last_university_edited_at: string | null
          level: string
          modules: NonNullable<Json>
          name: string
          official_url: string | null
          overview: string | null
          placement_available: boolean | null
          qualification: string | null
          requirements_json: Json | null
          seats_available: number | null
          slug: string | null
          source_fingerprint: string | null
          source_last_checked_at: string | null
          study_mode: string | null
          tenant_id: string
          toefl_overall: number | null
          tuition_amount: number | null
          tuition_currency: string | null
          university_id: string
          university_locked_fields: string[]
          updated_at: string | null
          verification_state: string
        }
        ComputedFields: never
        Insert: {
          academic_year?: string | null
          accreditation?: string | null
          active?: boolean | null
          app_fee?: number | null
          application_details?: NonNullable<Json>
          attendance?: string | null
          campus?: string | null
          career_outcomes?: string | null
          catalogue_status?: string
          course_code?: string | null
          created_at?: string | null
          data_status?: string
          delivery_type?: string | null
          description?: string | null
          discipline: string
          docs_required_json?: Json | null
          duration_months?: number | null
          english_requirements?: NonNullable<Json>
          entry_requirements?: Json | null
          faculty?: string | null
          fee_basis?: string | null
          fee_year?: string | null
          id?: string
          ielts_overall?: number | null
          intake_months?: number[] | null
          international_fee_verified?: boolean
          last_imported_at?: string | null
          last_university_edited_at?: string | null
          level: string
          modules?: NonNullable<Json>
          name: string
          official_url?: string | null
          overview?: string | null
          placement_available?: boolean | null
          qualification?: string | null
          requirements_json?: Json | null
          seats_available?: number | null
          slug?: string | null
          source_fingerprint?: string | null
          source_last_checked_at?: string | null
          study_mode?: string | null
          tenant_id: string
          toefl_overall?: number | null
          tuition_amount?: number | null
          tuition_currency?: string | null
          university_id: string
          university_locked_fields?: string[]
          updated_at?: string | null
          verification_state?: string
        }
        Update: {
          academic_year?: string | null
          accreditation?: string | null
          active?: boolean | null
          app_fee?: number | null
          application_details?: NonNullable<Json>
          attendance?: string | null
          campus?: string | null
          career_outcomes?: string | null
          catalogue_status?: string
          course_code?: string | null
          created_at?: string | null
          data_status?: string
          delivery_type?: string | null
          description?: string | null
          discipline?: string
          docs_required_json?: Json | null
          duration_months?: number | null
          english_requirements?: NonNullable<Json>
          entry_requirements?: Json | null
          faculty?: string | null
          fee_basis?: string | null
          fee_year?: string | null
          id?: string
          ielts_overall?: number | null
          intake_months?: number[] | null
          international_fee_verified?: boolean
          last_imported_at?: string | null
          last_university_edited_at?: string | null
          level?: string
          modules?: NonNullable<Json>
          name?: string
          official_url?: string | null
          overview?: string | null
          placement_available?: boolean | null
          qualification?: string | null
          requirements_json?: Json | null
          seats_available?: number | null
          slug?: string | null
          source_fingerprint?: string | null
          source_last_checked_at?: string | null
          study_mode?: string | null
          tenant_id?: string
          toefl_overall?: number | null
          tuition_amount?: number | null
          tuition_currency?: string | null
          university_id?: string
          university_locked_fields?: string[]
          updated_at?: string | null
          verification_state?: string
        }
        Relationships: [
          {
            foreignKeyName: "programs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programs_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "programs_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_relations: {
        Row: {
          amount: number | null
          child_agent_id: string
          created_at: string
          id: string
          level: number
          parent_agent_id: string
          status: string | null
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          child_agent_id: string
          created_at?: string
          id?: string
          level?: number
          parent_agent_id: string
          status?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          child_agent_id?: string
          created_at?: string
          id?: string
          level?: number
          parent_agent_id?: string
          status?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_relations_child_agent_id_fkey"
            columns: ["child_agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_relations_parent_agent_id_fkey"
            columns: ["parent_agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_relations_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          active: boolean | null
          agent_id: string
          code: string
          created_at: string | null
          id: string
          parent_agent_id: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          agent_id: string
          code: string
          created_at?: string | null
          id?: string
          parent_agent_id?: string | null
          tenant_id: string
        }
        Update: {
          active?: boolean | null
          agent_id?: string
          code?: string
          created_at?: string | null
          id?: string
          parent_agent_id?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referrals_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referrals_parent_agent_id_fkey"
            columns: ["parent_agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referrals_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      resource_library: {
        Row: {
          access_level: string | null
          category: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          file_extension: string | null
          file_name: string | null
          file_size: number | null
          file_type: string | null
          file_url: string | null
          id: string
          resource_type: string | null
          storage_path: string | null
          tags: string[] | null
          tenant_id: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          access_level?: string | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          file_extension?: string | null
          file_name?: string | null
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          resource_type?: string | null
          storage_path?: string | null
          tags?: string[] | null
          tenant_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          access_level?: string | null
          category?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          file_extension?: string | null
          file_name?: string | null
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          resource_type?: string | null
          storage_path?: string | null
          tags?: string[] | null
          tenant_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "resource_library_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_views: {
        Row: {
          columns: string[] | null
          context: string
          created_at: string | null
          filters: Json | null
          id: string
          is_default: boolean | null
          name: string
          sort: Json | null
          tenant_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          columns?: string[] | null
          context: string
          created_at?: string | null
          filters?: Json | null
          id?: string
          is_default?: boolean | null
          name: string
          sort?: Json | null
          tenant_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          columns?: string[] | null
          context?: string
          created_at?: string | null
          filters?: Json | null
          id?: string
          is_default?: boolean | null
          name?: string
          sort?: Json | null
          tenant_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_views_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_views_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_views_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      scholarship_sources: {
        Row: {
          country: string | null
          created_at: string
          created_by: string | null
          id: string
          last_checked_at: string | null
          name: string
          notes: string | null
          organisation: string | null
          trust_level: string
          updated_at: string
          website_url: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          last_checked_at?: string | null
          name: string
          notes?: string | null
          organisation?: string | null
          trust_level?: string
          updated_at?: string
          website_url: string
        }
        Update: {
          country?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          last_checked_at?: string | null
          name?: string
          notes?: string | null
          organisation?: string | null
          trust_level?: string
          updated_at?: string
          website_url?: string
        }
        Relationships: []
      }
      scholarship_verification_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          notes: string | null
          scholarship_id: string
          verified_fields: Json | null
          verifier_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          notes?: string | null
          scholarship_id: string
          verified_fields?: Json | null
          verifier_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          notes?: string | null
          scholarship_id?: string
          verified_fields?: Json | null
          verifier_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scholarship_verification_logs_scholarship_id_fkey"
            columns: ["scholarship_id"]
            isOneToOne: false
            referencedRelation: "scholarships"
            referencedColumns: ["id"]
          },
        ]
      }
      scholarships: {
        Row: {
          academic_requirements: string | null
          academic_year: string | null
          active: boolean | null
          admission_required_first: boolean | null
          african_students_eligible: boolean | null
          age_requirements: string | null
          amount_cents: number | null
          application_deadline: string | null
          application_steps: Json | null
          approved_by: string | null
          books_or_research_support: boolean | null
          canonical_url: string | null
          country: string | null
          coverage_type: string | null
          created_at: string | null
          created_by: string | null
          currency: string | null
          deadline: string | null
          description: string | null
          eligibility_criteria: Json | null
          eligible_nationalities: string[] | null
          english_requirements: string | null
          featured: boolean | null
          featured_image: string | null
          full_description: string | null
          funding_type: string | null
          id: string
          important_conditions: string | null
          institution_logo: string | null
          institution_name: string | null
          insurance_support: boolean | null
          internal_notes: string | null
          last_verified_at: string | null
          living_allowance: boolean | null
          name: string
          number_of_awards: number | null
          official_application_url: string | null
          official_source_url: string | null
          og_image: string | null
          opening_date: string | null
          program_id: string | null
          published_at: string | null
          renewable: boolean | null
          scholarship_value: string | null
          seo_description: string | null
          seo_title: string | null
          separate_application_required: boolean | null
          slug: string | null
          sponsor_name: string | null
          status: string
          study_level: string | null
          study_start_date: string | null
          subject_areas: string[] | null
          summary: string | null
          tenant_id: string | null
          title: string | null
          travel_allowance: boolean | null
          tuition_coverage: boolean | null
          university_id: string | null
          updated_at: string | null
          verification_checklist: Json | null
          verification_status: string
          visa_support: boolean | null
          work_experience_requirements: string | null
        }
        ComputedFields: never
        Insert: {
          academic_requirements?: string | null
          academic_year?: string | null
          active?: boolean | null
          admission_required_first?: boolean | null
          african_students_eligible?: boolean | null
          age_requirements?: string | null
          amount_cents?: number | null
          application_deadline?: string | null
          application_steps?: Json | null
          approved_by?: string | null
          books_or_research_support?: boolean | null
          canonical_url?: string | null
          country?: string | null
          coverage_type?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          deadline?: string | null
          description?: string | null
          eligibility_criteria?: Json | null
          eligible_nationalities?: string[] | null
          english_requirements?: string | null
          featured?: boolean | null
          featured_image?: string | null
          full_description?: string | null
          funding_type?: string | null
          id?: string
          important_conditions?: string | null
          institution_logo?: string | null
          institution_name?: string | null
          insurance_support?: boolean | null
          internal_notes?: string | null
          last_verified_at?: string | null
          living_allowance?: boolean | null
          name: string
          number_of_awards?: number | null
          official_application_url?: string | null
          official_source_url?: string | null
          og_image?: string | null
          opening_date?: string | null
          program_id?: string | null
          published_at?: string | null
          renewable?: boolean | null
          scholarship_value?: string | null
          seo_description?: string | null
          seo_title?: string | null
          separate_application_required?: boolean | null
          slug?: string | null
          sponsor_name?: string | null
          status?: string
          study_level?: string | null
          study_start_date?: string | null
          subject_areas?: string[] | null
          summary?: string | null
          tenant_id?: string | null
          title?: string | null
          travel_allowance?: boolean | null
          tuition_coverage?: boolean | null
          university_id?: string | null
          updated_at?: string | null
          verification_checklist?: Json | null
          verification_status?: string
          visa_support?: boolean | null
          work_experience_requirements?: string | null
        }
        Update: {
          academic_requirements?: string | null
          academic_year?: string | null
          active?: boolean | null
          admission_required_first?: boolean | null
          african_students_eligible?: boolean | null
          age_requirements?: string | null
          amount_cents?: number | null
          application_deadline?: string | null
          application_steps?: Json | null
          approved_by?: string | null
          books_or_research_support?: boolean | null
          canonical_url?: string | null
          country?: string | null
          coverage_type?: string | null
          created_at?: string | null
          created_by?: string | null
          currency?: string | null
          deadline?: string | null
          description?: string | null
          eligibility_criteria?: Json | null
          eligible_nationalities?: string[] | null
          english_requirements?: string | null
          featured?: boolean | null
          featured_image?: string | null
          full_description?: string | null
          funding_type?: string | null
          id?: string
          important_conditions?: string | null
          institution_logo?: string | null
          institution_name?: string | null
          insurance_support?: boolean | null
          internal_notes?: string | null
          last_verified_at?: string | null
          living_allowance?: boolean | null
          name?: string
          number_of_awards?: number | null
          official_application_url?: string | null
          official_source_url?: string | null
          og_image?: string | null
          opening_date?: string | null
          program_id?: string | null
          published_at?: string | null
          renewable?: boolean | null
          scholarship_value?: string | null
          seo_description?: string | null
          seo_title?: string | null
          separate_application_required?: boolean | null
          slug?: string | null
          sponsor_name?: string | null
          status?: string
          study_level?: string | null
          study_start_date?: string | null
          subject_areas?: string[] | null
          summary?: string | null
          tenant_id?: string | null
          title?: string | null
          travel_allowance?: boolean | null
          tuition_coverage?: boolean | null
          university_id?: string | null
          updated_at?: string | null
          verification_checklist?: Json | null
          verification_status?: string
          visa_support?: boolean | null
          work_experience_requirements?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "scholarships_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scholarships_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["program_id"]
          },
          {
            foreignKeyName: "scholarships_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scholarships_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "scholarships_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      security_alerts: {
        Row: {
          acknowledged: boolean | null
          acknowledged_at: string | null
          acknowledged_by: string | null
          created_at: string
          details: string | null
          event_type: string
          id: string
          metadata: Json | null
          severity: Database["public"]["Enums"]["security_event_severity"]
          source_event_id: string | null
          summary: string
          tenant_id: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          created_at?: string
          details?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          severity: Database["public"]["Enums"]["security_event_severity"]
          source_event_id?: string | null
          summary: string
          tenant_id?: string | null
        }
        Update: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          created_at?: string
          details?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          severity?: Database["public"]["Enums"]["security_event_severity"]
          source_event_id?: string | null
          summary?: string
          tenant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "security_alerts_source_event_id_fkey"
            columns: ["source_event_id"]
            isOneToOne: false
            referencedRelation: "security_audit_logs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "security_alerts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      security_audit_logs: {
        Row: {
          actor_email: string | null
          created_at: string
          description: string | null
          event_type: Database["public"]["Enums"]["security_event_type"]
          id: string
          ip_address: unknown
          metadata: Json | null
          severity: Database["public"]["Enums"]["security_event_severity"]
          tenant_id: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor_email?: string | null
          created_at?: string
          description?: string | null
          event_type: Database["public"]["Enums"]["security_event_type"]
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          severity: Database["public"]["Enums"]["security_event_severity"]
          tenant_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          actor_email?: string | null
          created_at?: string
          description?: string | null
          event_type?: Database["public"]["Enums"]["security_event_type"]
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          severity?: Database["public"]["Enums"]["security_event_severity"]
          tenant_id?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "security_audit_logs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      student_assignments: {
        Row: {
          assigned_at: string | null
          counselor_id: string
          id: string
          notes: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string | null
          counselor_id: string
          id?: string
          notes?: string | null
          student_id: string
        }
        Update: {
          assigned_at?: string | null
          counselor_id?: string
          id?: string
          notes?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_assignments_counselor_id_fkey"
            columns: ["counselor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_assignments_counselor_id_fkey"
            columns: ["counselor_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_assignments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      student_communications: {
        Row: {
          application_id: string | null
          author_id: string | null
          body: string
          channel: string
          created_at: string
          id: string
          provider_id: string | null
          recipient: string | null
          signature: string
          status: string
          student_id: string
          subject: string
          tenant_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          application_id?: string | null
          author_id?: string | null
          body: string
          channel: string
          created_at?: string
          id: string
          provider_id?: string | null
          recipient?: string | null
          signature?: string
          status: string
          student_id: string
          subject?: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          application_id?: string | null
          author_id?: string | null
          body?: string
          channel?: string
          created_at?: string
          id?: string
          provider_id?: string | null
          recipient?: string | null
          signature?: string
          status?: string
          student_id?: string
          subject?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_communications_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_communications_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_communications_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_communications_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_communications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      student_documents: {
        Row: {
          admin_review_notes: string | null
          admin_review_status: string | null
          admin_reviewed_at: string | null
          admin_reviewed_by: string | null
          checksum: string | null
          created_at: string | null
          document_type: string
          file_name: string
          file_size: number
          id: string
          mime_type: string
          storage_path: string
          student_id: string
          updated_at: string | null
          verification_notes: string | null
          verified_at: string | null
          verified_by: string | null
          verified_status: string | null
        }
        ComputedFields: never
        Insert: {
          admin_review_notes?: string | null
          admin_review_status?: string | null
          admin_reviewed_at?: string | null
          admin_reviewed_by?: string | null
          checksum?: string | null
          created_at?: string | null
          document_type: string
          file_name: string
          file_size: number
          id?: string
          mime_type: string
          storage_path: string
          student_id: string
          updated_at?: string | null
          verification_notes?: string | null
          verified_at?: string | null
          verified_by?: string | null
          verified_status?: string | null
        }
        Update: {
          admin_review_notes?: string | null
          admin_review_status?: string | null
          admin_reviewed_at?: string | null
          admin_reviewed_by?: string | null
          checksum?: string | null
          created_at?: string | null
          document_type?: string
          file_name?: string
          file_size?: number
          id?: string
          mime_type?: string
          storage_path?: string
          student_id?: string
          updated_at?: string | null
          verification_notes?: string | null
          verified_at?: string | null
          verified_by?: string | null
          verified_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "student_documents_admin_reviewed_by_fkey"
            columns: ["admin_reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_documents_admin_reviewed_by_fkey"
            columns: ["admin_reviewed_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_documents_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_documents_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "student_documents_verified_by_fkey"
            columns: ["verified_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      students: {
        Row: {
          address: Json | null
          address_line_1: string | null
          address_line_2: string | null
          agent_assigned_at: string | null
          archive_reason: string | null
          archived_at: string | null
          archived_by: string | null
          assigned_agent_id: string | null
          citizenship: string | null
          city: string | null
          city_of_birth: string | null
          consent_flags_json: Json | null
          contact_email: string | null
          contact_phone: string | null
          country_of_birth: string | null
          country_of_education: string | null
          country_of_residence: string | null
          coursefinder_fields_required: boolean
          created_at: string | null
          current_country: string | null
          date_of_birth: string | null
          dependants_travelling: number | null
          education_history: Json | null
          emergency_contact_country: string | null
          emergency_contact_email: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relationship: string | null
          finances_json: Json | null
          first_name: string | null
          gender: string | null
          guardian: Json | null
          has_other_citizenship: boolean | null
          has_visa_refusals: boolean | null
          highest_education_level: string | null
          id: string
          last_name: string | null
          legal_name: string | null
          lived_or_studied_abroad: boolean | null
          manual_status: string | null
          marital_status: string | null
          middle_name: string | null
          nationality: string | null
          no_gap_since_study: boolean | null
          other_citizenship: string | null
          passport_expiry: string | null
          passport_issue_country: string | null
          passport_issue_date: string | null
          passport_number: string | null
          payment_amount_cents: number | null
          payment_confirmed_at: string | null
          payment_currency: string | null
          payment_date: string | null
          payment_type: string | null
          permanent_address_line_1: string | null
          permanent_city: string | null
          permanent_country: string | null
          permanent_postal_code: string | null
          permanent_same_as_mailing: boolean
          permanent_state_region: string | null
          plan_type: string | null
          postal_code: string | null
          preferred_country: string | null
          preferred_course: string | null
          preferred_intake_month: number | null
          preferred_intake_year: number | null
          preferred_name: string | null
          preferred_study_area: string | null
          preferred_university: string | null
          previous_immigration_applications: boolean | null
          profile_completeness: number | null
          profile_id: string
          reference_code: string
          referral_source: string | null
          refund_eligibility: boolean | null
          secondary_board: string | null
          secondary_end_month: number | null
          secondary_end_year: number | null
          secondary_final_grade: string | null
          secondary_grades_band: string | null
          secondary_language_of_instruction: string | null
          secondary_qualification: string | null
          secondary_school_city: string | null
          secondary_school_country: string | null
          secondary_school_name: string | null
          secondary_school_state: string | null
          secondary_start_month: number | null
          secondary_start_year: number | null
          state_region: string | null
          tenant_id: string
          test_scores: Json | null
          updated_at: string | null
          visa_history_json: Json | null
          visa_refusal_country: string | null
          visa_refusal_reason: string | null
          visa_refusal_type: string | null
          visa_refusal_year: number | null
          waec_scratch_card_pin: string | null
          waec_scratch_card_serial: string | null
          whatsapp_number: string | null
          work_experience: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          address?: Json | null
          address_line_1?: string | null
          address_line_2?: string | null
          agent_assigned_at?: string | null
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          assigned_agent_id?: string | null
          citizenship?: string | null
          city?: string | null
          city_of_birth?: string | null
          consent_flags_json?: Json | null
          contact_email?: string | null
          contact_phone?: string | null
          country_of_birth?: string | null
          country_of_education?: string | null
          country_of_residence?: string | null
          coursefinder_fields_required?: boolean
          created_at?: string | null
          current_country?: string | null
          date_of_birth?: string | null
          dependants_travelling?: number | null
          education_history?: Json | null
          emergency_contact_country?: string | null
          emergency_contact_email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          finances_json?: Json | null
          first_name?: string | null
          gender?: string | null
          guardian?: Json | null
          has_other_citizenship?: boolean | null
          has_visa_refusals?: boolean | null
          highest_education_level?: string | null
          id?: string
          last_name?: string | null
          legal_name?: string | null
          lived_or_studied_abroad?: boolean | null
          manual_status?: string | null
          marital_status?: string | null
          middle_name?: string | null
          nationality?: string | null
          no_gap_since_study?: boolean | null
          other_citizenship?: string | null
          passport_expiry?: string | null
          passport_issue_country?: string | null
          passport_issue_date?: string | null
          passport_number?: string | null
          payment_amount_cents?: number | null
          payment_confirmed_at?: string | null
          payment_currency?: string | null
          payment_date?: string | null
          payment_type?: string | null
          permanent_address_line_1?: string | null
          permanent_city?: string | null
          permanent_country?: string | null
          permanent_postal_code?: string | null
          permanent_same_as_mailing?: boolean
          permanent_state_region?: string | null
          plan_type?: string | null
          postal_code?: string | null
          preferred_country?: string | null
          preferred_course?: string | null
          preferred_intake_month?: number | null
          preferred_intake_year?: number | null
          preferred_name?: string | null
          preferred_study_area?: string | null
          preferred_university?: string | null
          previous_immigration_applications?: boolean | null
          profile_completeness?: number | null
          profile_id: string
          reference_code?: string
          referral_source?: string | null
          refund_eligibility?: boolean | null
          secondary_board?: string | null
          secondary_end_month?: number | null
          secondary_end_year?: number | null
          secondary_final_grade?: string | null
          secondary_grades_band?: string | null
          secondary_language_of_instruction?: string | null
          secondary_qualification?: string | null
          secondary_school_city?: string | null
          secondary_school_country?: string | null
          secondary_school_name?: string | null
          secondary_school_state?: string | null
          secondary_start_month?: number | null
          secondary_start_year?: number | null
          state_region?: string | null
          tenant_id: string
          test_scores?: Json | null
          updated_at?: string | null
          visa_history_json?: Json | null
          visa_refusal_country?: string | null
          visa_refusal_reason?: string | null
          visa_refusal_type?: string | null
          visa_refusal_year?: number | null
          waec_scratch_card_pin?: string | null
          waec_scratch_card_serial?: string | null
          whatsapp_number?: string | null
          work_experience?: NonNullable<Json>
        }
        Update: {
          address?: Json | null
          address_line_1?: string | null
          address_line_2?: string | null
          agent_assigned_at?: string | null
          archive_reason?: string | null
          archived_at?: string | null
          archived_by?: string | null
          assigned_agent_id?: string | null
          citizenship?: string | null
          city?: string | null
          city_of_birth?: string | null
          consent_flags_json?: Json | null
          contact_email?: string | null
          contact_phone?: string | null
          country_of_birth?: string | null
          country_of_education?: string | null
          country_of_residence?: string | null
          coursefinder_fields_required?: boolean
          created_at?: string | null
          current_country?: string | null
          date_of_birth?: string | null
          dependants_travelling?: number | null
          education_history?: Json | null
          emergency_contact_country?: string | null
          emergency_contact_email?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          finances_json?: Json | null
          first_name?: string | null
          gender?: string | null
          guardian?: Json | null
          has_other_citizenship?: boolean | null
          has_visa_refusals?: boolean | null
          highest_education_level?: string | null
          id?: string
          last_name?: string | null
          legal_name?: string | null
          lived_or_studied_abroad?: boolean | null
          manual_status?: string | null
          marital_status?: string | null
          middle_name?: string | null
          nationality?: string | null
          no_gap_since_study?: boolean | null
          other_citizenship?: string | null
          passport_expiry?: string | null
          passport_issue_country?: string | null
          passport_issue_date?: string | null
          passport_number?: string | null
          payment_amount_cents?: number | null
          payment_confirmed_at?: string | null
          payment_currency?: string | null
          payment_date?: string | null
          payment_type?: string | null
          permanent_address_line_1?: string | null
          permanent_city?: string | null
          permanent_country?: string | null
          permanent_postal_code?: string | null
          permanent_same_as_mailing?: boolean
          permanent_state_region?: string | null
          plan_type?: string | null
          postal_code?: string | null
          preferred_country?: string | null
          preferred_course?: string | null
          preferred_intake_month?: number | null
          preferred_intake_year?: number | null
          preferred_name?: string | null
          preferred_study_area?: string | null
          preferred_university?: string | null
          previous_immigration_applications?: boolean | null
          profile_completeness?: number | null
          profile_id?: string
          reference_code?: string
          referral_source?: string | null
          refund_eligibility?: boolean | null
          secondary_board?: string | null
          secondary_end_month?: number | null
          secondary_end_year?: number | null
          secondary_final_grade?: string | null
          secondary_grades_band?: string | null
          secondary_language_of_instruction?: string | null
          secondary_qualification?: string | null
          secondary_school_city?: string | null
          secondary_school_country?: string | null
          secondary_school_name?: string | null
          secondary_school_state?: string | null
          secondary_start_month?: number | null
          secondary_start_year?: number | null
          state_region?: string | null
          tenant_id?: string
          test_scores?: Json | null
          updated_at?: string | null
          visa_history_json?: Json | null
          visa_refusal_country?: string | null
          visa_refusal_reason?: string | null
          visa_refusal_type?: string | null
          visa_refusal_year?: number | null
          waec_scratch_card_pin?: string | null
          waec_scratch_card_serial?: string | null
          whatsapp_number?: string | null
          work_experience?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "students_archived_by_fkey"
            columns: ["archived_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_archived_by_fkey"
            columns: ["archived_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_assigned_agent_id_fkey"
            columns: ["assigned_agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "students_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      survey_responses: {
        Row: {
          application_id: string
          created_at: string
          id: string
          responses: NonNullable<Json>
          student_id: string
        }
        ComputedFields: never
        Insert: {
          application_id: string
          created_at?: string
          id?: string
          responses?: NonNullable<Json>
          student_id: string
        }
        Update: {
          application_id?: string
          created_at?: string
          id?: string
          responses?: NonNullable<Json>
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_responses_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "survey_responses_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          application_id: string | null
          assignee_id: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          due_at: string | null
          id: string
          priority: string | null
          status: Database["public"]["Enums"]["task_status"] | null
          tenant_id: string
          title: string
          updated_at: string | null
          website_lead_id: string | null
        }
        ComputedFields: never
        Insert: {
          application_id?: string | null
          assignee_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          due_at?: string | null
          id?: string
          priority?: string | null
          status?: Database["public"]["Enums"]["task_status"] | null
          tenant_id: string
          title: string
          updated_at?: string | null
          website_lead_id?: string | null
        }
        Update: {
          application_id?: string | null
          assignee_id?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          due_at?: string | null
          id?: string
          priority?: string | null
          status?: Database["public"]["Enums"]["task_status"] | null
          tenant_id?: string
          title?: string
          updated_at?: string | null
          website_lead_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tasks_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_website_lead_id_fkey"
            columns: ["website_lead_id"]
            isOneToOne: false
            referencedRelation: "website_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          active: boolean | null
          brand_colors: Json | null
          created_at: string | null
          email_from: string
          id: string
          logo_url: string | null
          name: string
          settings: Json | null
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          brand_colors?: Json | null
          created_at?: string | null
          email_from: string
          id?: string
          logo_url?: string | null
          name: string
          settings?: Json | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          brand_colors?: Json | null
          created_at?: string | null
          email_from?: string
          id?: string
          logo_url?: string | null
          name?: string
          settings?: Json | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      test_scores: {
        Row: {
          created_at: string | null
          id: string
          report_url: string | null
          student_id: string
          subscores_json: Json | null
          test_date: string
          test_type: string
          total_score: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          report_url?: string | null
          student_id: string
          subscores_json?: Json | null
          test_date: string
          test_type: string
          total_score: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          report_url?: string | null
          student_id?: string
          subscores_json?: Json | null
          test_date?: string
          test_type?: string
          total_score?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "test_scores_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "students"
            referencedColumns: ["id"]
          },
        ]
      }
      typing_indicators: {
        Row: {
          conversation_id: string
          expires_at: string
          id: string
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          expires_at?: string
          id?: string
          started_at?: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          expires_at?: string
          id?: string
          started_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "typing_indicators_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      universities: {
        Row: {
          academic_year: string | null
          active: boolean | null
          application_fee_amount: number | null
          application_fee_currency: string | null
          application_fee_waived: boolean | null
          catalogue_discovered_count: number
          catalogue_fee_verified_count: number
          catalogue_intake_verified_count: number
          catalogue_last_completed_at: string | null
          catalogue_processed_count: number
          catalogue_requirements_verified_count: number
          catalogue_status: string
          catalogue_unresolved_count: number
          catalogue_verified_count: number
          city: string | null
          claimed_at: string | null
          commission_terms_json: Json | null
          country: string
          created_at: string | null
          description: string | null
          featured: boolean | null
          featured_highlight: string | null
          featured_image_url: string | null
          featured_listing_current_order_id: string | null
          featured_listing_expires_at: string | null
          featured_listing_last_paid_at: string | null
          featured_listing_status: string | null
          featured_priority: number | null
          featured_summary: string | null
          fee_year: string | null
          financial_terms_last_verified_at: string | null
          id: string
          initial_tuition_deposit_amount: number | null
          initial_tuition_deposit_currency: string | null
          initial_tuition_deposit_percentage: number | null
          last_catalogue_checked_at: string | null
          last_source_checked_at: string | null
          listing_status: string
          logo_url: string | null
          name: string
          outreach_status: string
          partnership_status: string | null
          partnership_tier: string
          profile_completeness_percent: number
          profile_readiness_status: string
          ranking: Json | null
          slug: string
          source_type: string
          source_url: string | null
          submission_config_json: Json | null
          submission_mode: string | null
          tenant_id: string
          updated_at: string | null
          verification_status: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          academic_year?: string | null
          active?: boolean | null
          application_fee_amount?: number | null
          application_fee_currency?: string | null
          application_fee_waived?: boolean | null
          catalogue_discovered_count?: number
          catalogue_fee_verified_count?: number
          catalogue_intake_verified_count?: number
          catalogue_last_completed_at?: string | null
          catalogue_processed_count?: number
          catalogue_requirements_verified_count?: number
          catalogue_status?: string
          catalogue_unresolved_count?: number
          catalogue_verified_count?: number
          city?: string | null
          claimed_at?: string | null
          commission_terms_json?: Json | null
          country: string
          created_at?: string | null
          description?: string | null
          featured?: boolean | null
          featured_highlight?: string | null
          featured_image_url?: string | null
          featured_listing_current_order_id?: string | null
          featured_listing_expires_at?: string | null
          featured_listing_last_paid_at?: string | null
          featured_listing_status?: string | null
          featured_priority?: number | null
          featured_summary?: string | null
          fee_year?: string | null
          financial_terms_last_verified_at?: string | null
          id?: string
          initial_tuition_deposit_amount?: number | null
          initial_tuition_deposit_currency?: string | null
          initial_tuition_deposit_percentage?: number | null
          last_catalogue_checked_at?: string | null
          last_source_checked_at?: string | null
          listing_status?: string
          logo_url?: string | null
          name: string
          outreach_status?: string
          partnership_status?: string | null
          partnership_tier?: string
          profile_completeness_percent?: number
          profile_readiness_status?: string
          ranking?: Json | null
          slug: string
          source_type?: string
          source_url?: string | null
          submission_config_json?: Json | null
          submission_mode?: string | null
          tenant_id: string
          updated_at?: string | null
          verification_status?: string
          website?: string | null
        }
        Update: {
          academic_year?: string | null
          active?: boolean | null
          application_fee_amount?: number | null
          application_fee_currency?: string | null
          application_fee_waived?: boolean | null
          catalogue_discovered_count?: number
          catalogue_fee_verified_count?: number
          catalogue_intake_verified_count?: number
          catalogue_last_completed_at?: string | null
          catalogue_processed_count?: number
          catalogue_requirements_verified_count?: number
          catalogue_status?: string
          catalogue_unresolved_count?: number
          catalogue_verified_count?: number
          city?: string | null
          claimed_at?: string | null
          commission_terms_json?: Json | null
          country?: string
          created_at?: string | null
          description?: string | null
          featured?: boolean | null
          featured_highlight?: string | null
          featured_image_url?: string | null
          featured_listing_current_order_id?: string | null
          featured_listing_expires_at?: string | null
          featured_listing_last_paid_at?: string | null
          featured_listing_status?: string | null
          featured_priority?: number | null
          featured_summary?: string | null
          fee_year?: string | null
          financial_terms_last_verified_at?: string | null
          id?: string
          initial_tuition_deposit_amount?: number | null
          initial_tuition_deposit_currency?: string | null
          initial_tuition_deposit_percentage?: number | null
          last_catalogue_checked_at?: string | null
          last_source_checked_at?: string | null
          listing_status?: string
          logo_url?: string | null
          name?: string
          outreach_status?: string
          partnership_status?: string | null
          partnership_tier?: string
          profile_completeness_percent?: number
          profile_readiness_status?: string
          ranking?: Json | null
          slug?: string
          source_type?: string
          source_url?: string | null
          submission_config_json?: Json | null
          submission_mode?: string | null
          tenant_id?: string
          updated_at?: string | null
          verification_status?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "universities_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: true
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      university_claims: {
        Row: {
          admin_notes: string | null
          claimant_user_id: string | null
          created_at: string
          department: string
          email_verified_at: string | null
          first_name: string
          id: string
          institutional_email: string
          job_title: string
          last_name: string
          phone: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          university_id: string
          updated_at: string
          verification_expires_at: string | null
          verification_token_hash: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          claimant_user_id?: string | null
          created_at?: string
          department: string
          email_verified_at?: string | null
          first_name: string
          id?: string
          institutional_email: string
          job_title: string
          last_name: string
          phone?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          university_id: string
          updated_at?: string
          verification_expires_at?: string | null
          verification_token_hash?: string | null
        }
        Update: {
          admin_notes?: string | null
          claimant_user_id?: string | null
          created_at?: string
          department?: string
          email_verified_at?: string | null
          first_name?: string
          id?: string
          institutional_email?: string
          job_title?: string
          last_name?: string
          phone?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          university_id?: string
          updated_at?: string
          verification_expires_at?: string | null
          verification_token_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "university_claims_claimant_user_id_fkey"
            columns: ["claimant_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "university_claims_claimant_user_id_fkey"
            columns: ["claimant_user_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "university_claims_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "university_claims_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "university_claims_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "university_claims_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      university_comparison_defaults: {
        Row: {
          academic_summary: string | null
          academic_year: string | null
          application_fee: number | null
          application_fee_waived: boolean | null
          created_at: string
          currency: string | null
          english_summary: string | null
          ielts_alternatives_accepted: boolean | null
          initial_deposit: number | null
          last_verified_at: string | null
          no_ielts_pathway: boolean | null
          payment_plan_summary: string | null
          review_due_at: string | null
          source_url: string | null
          university_id: string
          updated_at: string
          verification_status: string
          visa_document_type: string | null
        }
        ComputedFields: never
        Insert: {
          academic_summary?: string | null
          academic_year?: string | null
          application_fee?: number | null
          application_fee_waived?: boolean | null
          created_at?: string
          currency?: string | null
          english_summary?: string | null
          ielts_alternatives_accepted?: boolean | null
          initial_deposit?: number | null
          last_verified_at?: string | null
          no_ielts_pathway?: boolean | null
          payment_plan_summary?: string | null
          review_due_at?: string | null
          source_url?: string | null
          university_id: string
          updated_at?: string
          verification_status?: string
          visa_document_type?: string | null
        }
        Update: {
          academic_summary?: string | null
          academic_year?: string | null
          application_fee?: number | null
          application_fee_waived?: boolean | null
          created_at?: string
          currency?: string | null
          english_summary?: string | null
          ielts_alternatives_accepted?: boolean | null
          initial_deposit?: number | null
          last_verified_at?: string | null
          no_ielts_pathway?: boolean | null
          payment_plan_summary?: string | null
          review_due_at?: string | null
          source_url?: string | null
          university_id?: string
          updated_at?: string
          verification_status?: string
          visa_document_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "university_comparison_defaults_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: true
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "university_comparison_defaults_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: true
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      university_memberships: {
        Row: {
          active: boolean
          created_at: string
          id: string
          profile_id: string
          role: string
          university_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          profile_id: string
          role?: string
          university_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          profile_id?: string
          role?: string
          university_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "university_memberships_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "university_memberships_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "university_memberships_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "university_memberships_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      university_search_aliases: {
        Row: {
          alias: string
          created_at: string
          id: string
          normalized_alias: string
          university_id: string
        }
        ComputedFields: never
        Insert: {
          alias: string
          created_at?: string
          id?: string
          normalized_alias: string
          university_id: string
        }
        Update: {
          alias?: string
          created_at?: string
          id?: string
          normalized_alias?: string
          university_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "university_search_aliases_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "public_program_comparisons"
            referencedColumns: ["university_id"]
          },
          {
            foreignKeyName: "university_search_aliases_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      user_feedback: {
        Row: {
          admin_notes: string | null
          category: string
          contact_email: string | null
          contact_requested: boolean | null
          created_at: string
          feedback_type: string
          id: string
          message: string
          page_url: string | null
          rating: number | null
          resolved_at: string | null
          resolved_by: string | null
          status: string | null
          tenant_id: string
          updated_at: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          category: string
          contact_email?: string | null
          contact_requested?: boolean | null
          created_at?: string
          feedback_type: string
          id?: string
          message: string
          page_url?: string | null
          rating?: number | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string | null
          tenant_id: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          admin_notes?: string | null
          category?: string
          contact_email?: string | null
          contact_requested?: boolean | null
          created_at?: string
          feedback_type?: string
          id?: string
          message?: string
          page_url?: string | null
          rating?: number | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string | null
          tenant_id?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_feedback_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      user_presence: {
        Row: {
          id: string
          last_seen: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          last_seen?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          id?: string
          last_seen?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "staff_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      website_leads: {
        Row: {
          assignee_id: string | null
          budget_range: string | null
          campaign: string | null
          citizenship: string | null
          consent_at: string | null
          consent_granted: boolean
          created_at: string
          current_country: string | null
          email: string | null
          english_proficiency: string | null
          english_test: string | null
          english_test_score: string | null
          field_of_study: string | null
          first_name: string | null
          full_name: string | null
          gpa_scale: string | null
          grade_average: string | null
          graduation_year: string | null
          highest_education: string | null
          housing_preference: string | null
          id: string
          intake_season: string | null
          intake_year: string | null
          is_test: boolean
          landing_page: string | null
          last_name: string | null
          lead_score: number
          lead_temperature: string
          medium: string | null
          next_follow_up_at: string
          notes: string | null
          owner_id: string | null
          passport_ready: boolean | null
          phone: string | null
          preferred_contact: string | null
          preferred_destinations: string[]
          program_level: string | null
          proof_of_funds_ready: boolean | null
          raw_payload: NonNullable<Json>
          reference_code: string | null
          referrer: string | null
          scholarship_interest: boolean | null
          school_name: string | null
          source: string | null
          sponsor_ready: boolean | null
          stage: string
          study_area: string | null
          study_mode: string | null
          support_services: string[]
          tenant_id: string
          updated_at: string
          utm_content: string | null
          utm_term: string | null
          whatsapp: string | null
        }
        ComputedFields: never
        Insert: {
          assignee_id?: string | null
          budget_range?: string | null
          campaign?: string | null
          citizenship?: string | null
          consent_at?: string | null
          consent_granted?: boolean
          created_at?: string
          current_country?: string | null
          email?: string | null
          english_proficiency?: string | null
          english_test?: string | null
          english_test_score?: string | null
          field_of_study?: string | null
          first_name?: string | null
          full_name?: string | null
          gpa_scale?: string | null
          grade_average?: string | null
          graduation_year?: string | null
          highest_education?: string | null
          housing_preference?: string | null
          id?: string
          intake_season?: string | null
          intake_year?: string | null
          is_test?: boolean
          landing_page?: string | null
          last_name?: string | null
          lead_score?: number
          lead_temperature?: string
          medium?: string | null
          next_follow_up_at?: string
          notes?: string | null
          owner_id?: string | null
          passport_ready?: boolean | null
          phone?: string | null
          preferred_contact?: string | null
          preferred_destinations?: string[]
          program_level?: string | null
          proof_of_funds_ready?: boolean | null
          raw_payload?: NonNullable<Json>
          reference_code?: string | null
          referrer?: string | null
          scholarship_interest?: boolean | null
          school_name?: string | null
          source?: string | null
          sponsor_ready?: boolean | null
          stage?: string
          study_area?: string | null
          study_mode?: string | null
          support_services?: string[]
          tenant_id?: string
          updated_at?: string
          utm_content?: string | null
          utm_term?: string | null
          whatsapp?: string | null
        }
        Update: {
          assignee_id?: string | null
          budget_range?: string | null
          campaign?: string | null
          citizenship?: string | null
          consent_at?: string | null
          consent_granted?: boolean
          created_at?: string
          current_country?: string | null
          email?: string | null
          english_proficiency?: string | null
          english_test?: string | null
          english_test_score?: string | null
          field_of_study?: string | null
          first_name?: string | null
          full_name?: string | null
          gpa_scale?: string | null
          grade_average?: string | null
          graduation_year?: string | null
          highest_education?: string | null
          housing_preference?: string | null
          id?: string
          intake_season?: string | null
          intake_year?: string | null
          is_test?: boolean
          landing_page?: string | null
          last_name?: string | null
          lead_score?: number
          lead_temperature?: string
          medium?: string | null
          next_follow_up_at?: string
          notes?: string | null
          owner_id?: string | null
          passport_ready?: boolean | null
          phone?: string | null
          preferred_contact?: string | null
          preferred_destinations?: string[]
          program_level?: string | null
          proof_of_funds_ready?: boolean | null
          raw_payload?: NonNullable<Json>
          reference_code?: string | null
          referrer?: string | null
          scholarship_interest?: boolean | null
          school_name?: string | null
          source?: string | null
          sponsor_ready?: boolean | null
          stage?: string
          study_area?: string | null
          study_mode?: string | null
          support_services?: string[]
          tenant_id?: string
          updated_at?: string
          utm_content?: string | null
          utm_term?: string | null
          whatsapp?: string | null
        }
        Relationships: []
      }
      whatsapp_logs: {
        Row: {
          broadcast_id: string | null
          created_at: string
          error_message: string | null
          id: string
          phone: string | null
          provider_message_id: string | null
          recipient_id: string | null
          status: string
          template_name: string | null
          tenant_id: string
        }
        ComputedFields: never
        Insert: {
          broadcast_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          phone?: string | null
          provider_message_id?: string | null
          recipient_id?: string | null
          status: string
          template_name?: string | null
          tenant_id: string
        }
        Update: {
          broadcast_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          phone?: string | null
          provider_message_id?: string | null
          recipient_id?: string | null
          status?: string
          template_name?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_logs_broadcast_id_fkey"
            columns: ["broadcast_id"]
            isOneToOne: false
            referencedRelation: "broadcasts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      public_program_comparisons: {
        Row: {
          academic_summary: string | null
          academic_year: string | null
          application_deadline: string | null
          application_fee: number | null
          application_fee_waived: boolean | null
          city: string | null
          country: string | null
          currency: string | null
          discipline: string | null
          english_summary: string | null
          estimated_first_year_cost: number | null
          ielts_alternatives_accepted: boolean | null
          initial_deposit: number | null
          last_verified_at: string | null
          level: string | null
          next_intake: string | null
          no_ielts_pathway: boolean | null
          program_id: string | null
          program_name: string | null
          scholarship_available: boolean | null
          scholarship_maximum: number | null
          source_url: string | null
          tuition_amount: number | null
          university_id: string | null
          university_name: string | null
          verification_status: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      staff_profiles: {
        Row: {
          account_status: string | null
          active: boolean | null
          active_sessions: number | null
          activity_last_seen: string | null
          activity_score: number | null
          avatar_url: string | null
          completed_tasks: number | null
          created_at: string | null
          dashboard_permissions: string[] | null
          email: string | null
          full_name: string | null
          id: string | null
          last_active_at: string | null
          locale: string | null
          login_count: number | null
          permissions: string[] | null
          phone: string | null
          position: string | null
          role: Database["public"]["Enums"]["app_role"] | null
          status: string | null
          tasks_completed: number | null
          tenant_id: string | null
          timezone: string | null
          title: string | null
          total_logins: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_status?: never
          active?: boolean | null
          active_sessions?: never
          activity_last_seen?: string | null
          activity_score?: never
          avatar_url?: string | null
          completed_tasks?: never
          created_at?: string | null
          dashboard_permissions?: never
          email?: string | null
          full_name?: string | null
          id?: string | null
          last_active_at?: string | null
          locale?: string | null
          login_count?: never
          permissions?: never
          phone?: string | null
          position?: never
          role?: Database["public"]["Enums"]["app_role"] | null
          status?: never
          tasks_completed?: never
          tenant_id?: string | null
          timezone?: string | null
          title?: never
          total_logins?: never
          updated_at?: string | null
        }
        Update: {
          account_status?: never
          active?: boolean | null
          active_sessions?: never
          activity_last_seen?: string | null
          activity_score?: never
          avatar_url?: string | null
          completed_tasks?: never
          created_at?: string | null
          dashboard_permissions?: never
          email?: string | null
          full_name?: string | null
          id?: string | null
          last_active_at?: string | null
          locale?: string | null
          login_count?: never
          permissions?: never
          phone?: string | null
          position?: never
          role?: Database["public"]["Enums"]["app_role"] | null
          status?: never
          tasks_completed?: never
          tenant_id?: string | null
          timezone?: string | null
          title?: never
          total_logins?: never
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      actor_is_active_admin_or_staff: {
        Args: { p_user_id: string }
        Returns: boolean
      }
      application_profile_gate_status: {
        Args: { p_application_id: string }
        Returns: Json
      }
      can_manage_partner_workspace: {
        Args: { p_profile_id: string }
        Returns: boolean
      }
      can_manage_university_application: {
        Args: { p_application_id: string; p_user_id: string }
        Returns: boolean
      }
      check_signup_availability: {
        Args: { p_email?: string; p_phone?: string }
        Returns: Json
      }
      claim_due_broadcasts: {
        Args: { p_limit?: number }
        Returns: {
          id: string
        }[]
      }
      coursefinder_profile_missing: {
        Args: { p_student_id: string }
        Returns: string[]
      }
      create_notification: {
        Args: {
          p_action_url?: string
          p_content: string
          p_metadata?: Json
          p_tenant_id: string
          p_title: string
          p_type: string
          p_user_id: string
        }
        Returns: string
      }
      current_user_tenant_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      diagnose_app_update_issue: { Args: { p_app_id: string }; Returns: Json }
      ensure_agent_team_invite_code: {
        Args: { p_agent_profile_id: string; p_regenerate?: boolean }
        Returns: string
      }
      ensure_partner_workspace: {
        Args: { p_profile_id: string }
        Returns: string
      }
      ensure_user_profile: {
        Args: {
          p_country?: string
          p_email?: string
          p_full_name?: string
          p_phone?: string
          p_role?: string
          p_user_id?: string
        }
        Returns: Json
      }
      find_duplicate_students: {
        Args: { p_limit?: number }
        Returns: {
          created_at: string
          duplicate_match_ids: string[]
          duplicate_type: string
          email: string
          full_name: string
          match_count: number
          phone: string
          profile_id: string
          student_id: string
        }[]
      }
      find_scholarship_duplicates: {
        Args: {
          p_academic_year: string
          p_application_url: string
          p_exclude_id?: string
          p_institution: string
          p_source_url: string
          p_sponsor: string
          p_title: string
        }
        Returns: {
          academic_year: string
          id: string
          institution_name: string
          match_reason: string
          status: string
          title: string
        }[]
      }
      flag_stale_comparison_data: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_admin_student_review_bundle: {
        Args: { p_student_id: string }
        Returns: Json
      }
      get_agent_performance_metrics: {
        Args: { agent_id_param: string }
        Returns: Json
      }
      get_messaging_contacts: {
        Args: { p_limit?: number; p_search?: string }
        Returns: {
          avatar_url: string
          contact_type: string
          email: string
          full_name: string
          headline: string
          profile_id: string
          role: Database["public"]["Enums"]["app_role"]
        }[]
      }
      get_my_profile: {
        Args: Record<PropertyKey, never>
        Returns: {
          active: boolean | null
          avatar_url: string | null
          country: string | null
          created_at: string | null
          email: string
          full_name: string
          id: string
          locale: string | null
          onboarded: boolean | null
          phone: string | null
          role: Database["public"]["Enums"]["app_role"]
          tenant_id: string
          timezone: string | null
          updated_at: string | null
          username: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_or_create_conversation: {
        Args: {
          p_other_user_id: string
          p_tenant_id: string
          p_user_id: string
        }
        Returns: string
      }
      get_or_create_university: {
        Args: {
          p_contact_email?: string
          p_contact_name?: string
          p_country?: string
          p_name?: string
          p_tenant_id: string
        }
        Returns: string
      }
      get_primary_role: {
        Args: { p_user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      get_public_featured_universities: {
        Args: Record<PropertyKey, never>
        Returns: {
          city: string
          country: string
          featured_highlight: string
          featured_priority: number
          featured_summary: string
          id: string
          logo_url: string
          name: string
        }[]
      }
      get_student_details_for_application: {
        Args: { p_application_id: string }
        Returns: {
          address: Json
          contact_email: string
          contact_phone: string
          current_country: string
          date_of_birth: string
          finances_json: Json
          guardian: Json
          legal_name: string
          nationality: string
          passport_expiry: string
          passport_number: string
          preferred_name: string
          profile_avatar_url: string
          profile_email: string
          profile_full_name: string
          profile_id: string
          profile_phone: string
          student_id: string
          visa_history_json: Json
        }[]
      }
      get_student_document_signed_url: {
        Args: { p_document_id: string; p_expires_in?: number }
        Returns: string
      }
      get_students_by_tenant: {
        Args: { p_tenant_id: string }
        Returns: {
          application_count: number
          student: Json
          student_id: string
        }[]
      }
      get_students_for_university_applications: {
        Args: { p_student_ids: string[] }
        Returns: {
          current_country: string
          date_of_birth: string
          id: string
          legal_name: string
          nationality: string
          preferred_name: string
          profile_avatar_url: string
          profile_email: string
          profile_name: string
        }[]
      }
      get_university_id_for_user: { Args: { user_id: string }; Returns: string }
      get_unread_count: {
        Args: { p_conversation_id: string; p_user_id: string }
        Returns: number
      }
      get_user_role: {
        Args: { user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      get_user_tenant: { Args: { user_id: string }; Returns: string }
      has_role: {
        Args: {
          p_role: Database["public"]["Enums"]["app_role"]
          p_user_id: string
        }
        Returns: boolean
      }
      has_sharing_authorisation: {
        Args: { p_student_id: string }
        Returns: boolean
      }
      is_admin_or_staff: { Args: { user_id: string }; Returns: boolean }
      is_agent_for_application: {
        Args: { _application_id: string; _user_id: string }
        Returns: boolean
      }
      is_agent_for_student: {
        Args: { _student_id: string; _user_id: string }
        Returns: boolean
      }
      is_broadcast_manager: { Args: { _tenant_id: string }; Returns: boolean }
      is_conversation_participant: {
        Args: { p_conversation_id: string; p_user_id?: string }
        Returns: boolean
      }
      is_student_owner: {
        Args: { _student_id: string; _user_id: string }
        Returns: boolean
      }
      is_username_available: { Args: { candidate: string }; Returns: boolean }
      isolate_partner_profile: {
        Args: { p_profile_id: string }
        Returns: string
      }
      mark_all_notifications_read: {
        Args: { p_user_id: string }
        Returns: number
      }
      mark_conversation_read: {
        Args: { conversation_uuid: string }
        Returns: undefined
      }
      mark_notification_read: {
        Args: { p_notification_id: string }
        Returns: boolean
      }
      messaging_inbox_summaries: {
        Args: Record<PropertyKey, never>
        Returns: {
          conversation_id: string
          last_message: Json
          unread_count: number
        }[]
      }
      normalize_catalogue_search: { Args: { p_query: string }; Returns: string }
      notify_course_recommendation: {
        Args: { p_program_id: string; p_reason?: string; p_student_id: string }
        Returns: string
      }
      override_application_profile_gate: {
        Args: { p_application_id: string; p_reason: string }
        Returns: string
      }
      partner_needs_isolation: {
        Args: { p_profile_id: string }
        Returns: boolean
      }
      partner_review_student_document: {
        Args: { p_document_id: string; p_notes?: string; p_status: string }
        Returns: boolean
      }
      record_sharing_authorisation: {
        Args: { p_wording_version: string }
        Returns: string
      }
      resolve_signup_role: {
        Args: { p_app_meta: Json; p_user_meta: Json }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      review_university_claim: {
        Args: { p_admin_notes?: string; p_claim_id: string; p_decision: string }
        Returns: string
      }
      scholarships_apply_expiry_sweep: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      search_agent_contacts: {
        Args: { search_query: string }
        Returns: {
          avatar_url: string
          email: string
          full_name: string
          id: string
        }[]
      }
      search_programmes:
        | {
            Args: {
              p_country?: string
              p_intake_month?: number
              p_intake_year?: number
              p_level?: string
              p_limit?: number
              p_offset?: number
              p_query?: string
            }
            Returns: {
              discipline: string
              duration_months: number
              id: string
              intake_months: number[]
              level: string
              name: string
              qualification: string
              rank_score: number
              total_count: number
              tuition_amount: number
              tuition_currency: string
              university_city: string
              university_country: string
              university_id: string
              university_logo_url: string
              university_name: string
              university_slug: string
            }[]
          }
        | {
            Args: {
              p_country?: string
              p_intake_month?: number
              p_intake_year?: number
              p_level?: string
              p_limit?: number
              p_offset?: number
              p_query?: string
              p_university_id?: string
            }
            Returns: {
              discipline: string
              duration_months: number
              id: string
              intake_months: number[]
              level: string
              name: string
              qualification: string
              rank_score: number
              total_count: number
              tuition_amount: number
              tuition_currency: string
              university_city: string
              university_country: string
              university_id: string
              university_logo_url: string
              university_name: string
              university_slug: string
            }[]
          }
      send_profile_completion_reminders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      university_is_outreach_ready: {
        Args: { p_university_id: string }
        Returns: boolean
      }
      university_update_application_status: {
        Args: { p_application_id: string; p_notes?: string; p_status: string }
        Returns: Json
      }
      update_application_review: {
        Args: {
          p_append_timeline_event?: Json
          p_application_id: string
          p_internal_notes?: string
          p_new_status?: string
        }
        Returns: Json
      }
      update_application_review_text: {
        Args: {
          p_append_timeline_event?: Json
          p_application_id: string
          p_internal_notes?: string
          p_new_status?: string
        }
        Returns: Json
      }
      user_claimed_university_ids: {
        Args: { _user_id: string }
        Returns: {
          university_id: string
        }[]
      }
      validate_course_search_filters: {
        Args: { p_filters: Json }
        Returns: Json
      }
      withdraw_sharing_authorisation: {
        Args: { p_student_id: string }
        Returns: number
      }
    }
    Enums: {
      app_role:
        | "student"
        | "agent"
        | "partner"
        | "staff"
        | "admin"
        | "counselor"
        | "verifier"
        | "finance"
        | "school_rep"
      application_status:
        | "draft"
        | "submitted"
        | "screening"
        | "conditional_offer"
        | "unconditional_offer"
        | "cas_loa"
        | "visa"
        | "enrolled"
        | "withdrawn"
        | "deferred"
      commission_status: "pending" | "approved" | "paid" | "clawback"
      document_type:
        | "passport"
        | "transcript"
        | "ielts"
        | "toefl"
        | "sop"
        | "cv"
        | "lor"
        | "portfolio"
        | "other"
      featured_listing_status: "active" | "pending" | "expired" | "cancelled"
      message_type: "text" | "system" | "document"
      notification_channel: "email" | "sms" | "whatsapp" | "in_app"
      notification_status: "pending" | "sent" | "failed" | "delivered"
      offer_type: "conditional" | "unconditional"
      payment_purpose:
        | "application_fee"
        | "service_fee"
        | "deposit"
        | "tuition"
        | "other"
      payment_status: "pending" | "succeeded" | "failed" | "refunded"
      security_event_severity: "low" | "medium" | "high" | "critical"
      security_event_type:
        | "failed_authentication"
        | "privilege_escalation_attempt"
        | "suspicious_activity"
        | "policy_violation"
        | "custom"
      task_status: "open" | "in_progress" | "done" | "blocked"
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
      app_role: [
        "student",
        "agent",
        "partner",
        "staff",
        "admin",
        "counselor",
        "verifier",
        "finance",
        "school_rep",
      ],
      application_status: [
        "draft",
        "submitted",
        "screening",
        "conditional_offer",
        "unconditional_offer",
        "cas_loa",
        "visa",
        "enrolled",
        "withdrawn",
        "deferred",
      ],
      commission_status: ["pending", "approved", "paid", "clawback"],
      document_type: [
        "passport",
        "transcript",
        "ielts",
        "toefl",
        "sop",
        "cv",
        "lor",
        "portfolio",
        "other",
      ],
      featured_listing_status: ["active", "pending", "expired", "cancelled"],
      message_type: ["text", "system", "document"],
      notification_channel: ["email", "sms", "whatsapp", "in_app"],
      notification_status: ["pending", "sent", "failed", "delivered"],
      offer_type: ["conditional", "unconditional"],
      payment_purpose: [
        "application_fee",
        "service_fee",
        "deposit",
        "tuition",
        "other",
      ],
      payment_status: ["pending", "succeeded", "failed", "refunded"],
      security_event_severity: ["low", "medium", "high", "critical"],
      security_event_type: [
        "failed_authentication",
        "privilege_escalation_attempt",
        "suspicious_activity",
        "policy_violation",
        "custom",
      ],
      task_status: ["open", "in_progress", "done", "blocked"],
    },
  },
} as const
