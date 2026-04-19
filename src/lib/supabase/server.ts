import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { serverEnv } from "@/lib/env";

let serviceClient: SupabaseClient | null = null;

/**
 * Service role 클라이언트. RLS를 우회하므로 서버 라우트에서만 사용.
 * 절대 클라이언트 번들에 노출 금지.
 */
export function supabaseService(): SupabaseClient {
  if (serviceClient) return serviceClient;
  const env = serverEnv();
  serviceClient = createClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: { persistSession: false, autoRefreshToken: false },
    },
  );
  return serviceClient;
}
