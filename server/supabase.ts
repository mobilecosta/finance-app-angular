import { createClient } from "@supabase/supabase-js";
import { ENV } from "./_core/env";

// Supabase client for server-side operations
export const supabase = createClient(
  ENV.supabaseUrl,
  ENV.supabaseServiceRoleKey
);

// Supabase client for anonymous/public operations
export const supabasePublic = createClient(
  ENV.supabaseUrl,
  ENV.supabaseAnonKey
);
