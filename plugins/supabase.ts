import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/schema";

export default defineNuxtPlugin(() => {
  const runtimeConfig = useRuntimeConfig();
  // @supabase/supabase-js v2 requires a valid URL; keep a placeholder so
  // prerender/build can run when env vars are not injected.
  const url =
    (runtimeConfig.public.SUPABASE_URL as string | undefined) ||
    "https://example.supabase.co";
  const key =
    (runtimeConfig.public.SUPABASE_KEY as string | undefined) ||
    "public-anon-key";

  const supabase = createClient<Database>(url, key);

  return {
    provide: {
      supabase,
    },
  };
});
