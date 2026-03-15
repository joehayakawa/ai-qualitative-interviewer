import { createBrowserClient } from "@supabase/ssr";

import { assertEnv } from "@/lib/env";

export function createSupabaseBrowserClient() {
  return createBrowserClient(
    assertEnv("NEXT_PUBLIC_SUPABASE_URL"),
    assertEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY")
  );
}
