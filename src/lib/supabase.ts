import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Create client if configured, otherwise null or fallback empty client to prevent crash
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null as any;

/**
 * Log setup state in development
 */
if (!isSupabaseConfigured) {
  console.info('Elevate OS is running in Standalone offline-friendly mode using LocalStorage persistence.');
} else {
  console.info('Elevate OS is successfully connected to Supabase.');
}
