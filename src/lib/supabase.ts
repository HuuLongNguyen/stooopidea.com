import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Singleton — created lazily so module evaluation never throws at build time
// or when .env.local isn't present yet.
let _client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!_client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      throw new Error(
        "Supabase credentials missing. Copy .env.local.example → .env.local and add your project URL and anon key, then restart the dev server."
      );
    }
    _client = createClient(url, key);
  }
  return _client;
}

// ── Types matching the DB schema ─────────────────────────────

export type DbProduct = {
  id: string;
  name_en: string;
  name_vi: string;
  url: string;
  description_en: string;
  description_vi: string;
  uselessness_score: number;
  svg_key: string;
  created_at: string;
  vote_count: number;
};

export type DbVote = {
  id: string;
  product_id: string;
  voter_id: string;
  created_at: string;
};
