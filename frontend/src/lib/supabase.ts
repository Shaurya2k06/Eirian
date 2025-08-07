import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      wills: {
        Row: {
          id: string
          user_id: string
          title: string
          content: string
          is_encrypted: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          content: string
          is_encrypted?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          content?: string
          is_encrypted?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      emergency_contacts: {
        Row: {
          id: string
          user_id: string
          name: string
          email: string
          phone?: string
          relationship: string
          is_verified: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          email: string
          phone?: string
          relationship: string
          is_verified?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          email?: string
          phone?: string
          relationship?: string
          is_verified?: boolean
          created_at?: string
        }
      }
      inactivity_logs: {
        Row: {
          id: string
          user_id: string
          last_active: string
          triggered: boolean
          trigger_date?: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          last_active: string
          triggered?: boolean
          trigger_date?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          last_active?: string
          triggered?: boolean
          trigger_date?: string
          created_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          user_id: string
          contact_id: string
          message: string
          delivery_status: 'pending' | 'sent' | 'failed'
          sent_at?: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          contact_id: string
          message: string
          delivery_status?: 'pending' | 'sent' | 'failed'
          sent_at?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          contact_id?: string
          message?: string
          delivery_status?: 'pending' | 'sent' | 'failed'
          sent_at?: string
          created_at?: string
        }
      }
      documents: {
        Row: {
          id: string
          user_id: string
          filename: string
          file_url: string
          file_size: number
          mime_type: string
          is_encrypted: boolean
          uploaded_at: string
        }
        Insert: {
          id?: string
          user_id: string
          filename: string
          file_url: string
          file_size: number
          mime_type: string
          is_encrypted?: boolean
          uploaded_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          filename?: string
          file_url?: string
          file_size?: number
          mime_type?: string
          is_encrypted?: boolean
          uploaded_at?: string
        }
      }
    }
  }
}
