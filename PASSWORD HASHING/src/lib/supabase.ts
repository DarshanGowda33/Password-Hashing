import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://ijxngalcyucdcvndynug.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlqeG5nYWxjeXVjZGN2bmR5bnVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyMjg5NjMsImV4cCI6MjA3NzgwNDk2M30.PHR13W1qHQ3Dts4THNRV28N9ofQC0CnTsUZ46_yDDWc';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
