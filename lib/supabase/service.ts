import { createClient } from "@supabase/supabase-js";

import { assertEnv } from "@/lib/env";

export function createSupabaseServiceClient() {
  return createClient(
    assertEnv("NEXT_PUBLIC_SUPABASE_URL"),
    assertEnv("SUPABASE_SERVICE_ROLE_KEY"),
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  );
}
