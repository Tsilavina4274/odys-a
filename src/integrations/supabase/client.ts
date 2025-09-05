import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Provide a safe fallback when env vars are missing so the app can still render.
function createMockClient() {
  const message = 'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY via environment variables.';

  // Chainable query builder that returns the same object for filters and
  // resolves with an error for terminal operations
  const chain: any = {
    // filters / modifiers (chainable)
    eq: () => chain,
    neq: () => chain,
    in: () => chain,
    not: () => chain,
    gte: () => chain,
    lte: () => chain,
    like: () => chain,
    ilike: () => chain,
    order: () => chain,
    limit: () => chain,
    range: () => chain,

    // terminal operations
    select: async () => ({ data: null, error: { message } }),
    insert: async () => ({ data: null, error: { message } }),
    upsert: async () => ({ data: null, error: { message } }),
    update: async () => ({ data: null, error: { message } }),
    delete: async () => ({ data: null, error: { message } }),
    single: async () => ({ data: null, error: { message } }),
    maybeSingle: async () => ({ data: null, error: { message } }),
  };

  const mock: any = {
    from: () => chain,
    rpc: async () => ({ data: null, error: { message } }),
    auth: {
      async signInWithPassword() {
        return { data: { user: null, session: null }, error: { message } };
      },
      async signUp() {
        return { data: { user: null, session: null }, error: { message } };
      },
      async signOut() {
        return { error: { message } };
      },
      async getUser() {
        return { data: { user: null }, error: { message } };
      },
      async getSession() {
        return { data: { session: null }, error: { message } };
      },
      async resetPasswordForEmail() {
        return { data: null, error: { message } };
      },
      async updateUser() {
        return { data: null, error: { message } };
      },
      onAuthStateChange() {
        return { data: { subscription: { unsubscribe: () => {} } }, error: null };
      },
    },
  };

  return mock;
}

// Export a real client if configured, otherwise a mock client that fails gracefully
export const supabase: ReturnType<typeof createClient<Database>> | any =
  SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY
    ? createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          storage: localStorage,
          persistSession: true,
          autoRefreshToken: true,
        },
      })
    : createMockClient();
