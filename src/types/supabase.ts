export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          role: 'jobseeker' | 'employer' | 'admin'
          name: string
          email: string
          avatar_url: string | null
          phone: string | null
          location: string | null
          bio: string | null
          resume_url: string | null
          linkedin_url: string | null
          github_url: string | null
          portfolio_url: string | null
          company: string | null
          company_size: string | null
          company_industry: string | null
          company_website: string | null
          status: string | null
          email_verified: boolean | null
          phone_verified: boolean | null
          created_at: string | null
          updated_at: string | null
          last_login: string | null
        }
        Insert: {
          id: string
          role?: 'jobseeker' | 'employer' | 'admin'
          name: string
          email: string
          avatar_url?: string | null
          phone?: string | null
          location?: string | null
          bio?: string | null
          resume_url?: string | null
          linkedin_url?: string | null
          github_url?: string | null
          portfolio_url?: string | null
          company?: string | null
          company_size?: string | null
          company_industry?: string | null
          company_website?: string | null
          status?: string | null
          email_verified?: boolean | null
          phone_verified?: boolean | null
          created_at?: string | null
          updated_at?: string | null
          last_login?: string | null
        }
        Update: {
          id?: string
          role?: 'jobseeker' | 'employer' | 'admin'
          name?: string
          email?: string
          avatar_url?: string | null
          phone?: string | null
          location?: string | null
          bio?: string | null
          resume_url?: string | null
          linkedin_url?: string | null
          github_url?: string | null
          portfolio_url?: string | null
          company?: string | null
          company_size?: string | null
          company_industry?: string | null
          company_website?: string | null
          status?: string | null
          email_verified?: boolean | null
          phone_verified?: boolean | null
          created_at?: string | null
          updated_at?: string | null
          last_login?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}