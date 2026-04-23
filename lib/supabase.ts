import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const supabaseServer = createClient(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          avatar_url: string | null;
          subscription_tier: string;
          stripe_customer_id: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      deployments: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          description: string | null;
          status: string;
          git_repo_url: string | null;
          branch: string;
          deployment_url: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      instances: {
        Row: {
          id: string;
          deployment_id: string;
          user_id: string;
          region: string;
          status: string;
          cpu_usage: number;
          memory_usage: number;
          created_at: string;
          updated_at: string;
        };
      };
    };
  };
};
