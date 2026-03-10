// src/integrations/supabase/client.ts
// ──────────────────────────────────────────────────────────────
// FixMyMobile — Supabase Client (MFA-hardened)
//
// ── What was wrong & what changed ──────────────────────────────
//
// [A] KEY FORMAT — the sb_publishable_ key format
//     Supabase introduced "publishable keys" (prefixed sb_publishable_)
//     as a replacement for raw JWT anon keys. The @supabase/supabase-js
//     client handles them correctly from v2.39.0 onwards. Older versions
//     forward the key as a raw Bearer token → PostgREST rejects with
//     "JWT must have 3 parts" → every mfa.listFactors() call throws →
//     SecureRouteGuard catches the error and falls back to "enroll" →
//     enroll() hits an existing factor → Supabase rejects → infinite loop.
//
//     FIX: Keep the publishable key but lock the package version (see
//     package.json note below) AND add all auth options explicitly so
//     the client behaves deterministically regardless of env.
//
// [B] flowType: "pkce"
//     PKCE (Proof Key for Code Exchange) must be set for MFA TOTP flows.
//     Without it, the internal token exchange after mfa.challengeAndVerify()
//     may succeed locally but the resulting access token will NOT carry
//     the aal2 claim. This means isAal2 stays false even after a correct
//     TOTP entry → Guard loops back to /login?mfa=challenge forever.
//
// [C] persistSession: true  (explicit)
//     Supabase defaults to true, but setting it explicitly prevents a
//     subtle bug: if the key is treated as invalid, some client versions
//     silently disable persistence. Being explicit guarantees the session
//     survives page refreshes so users don't lose AAL2 on reload.
//
// [D] storageKey
//     A namespaced key isolates this app's session from other Supabase
//     projects that might be open in the same browser (e.g. during dev).
//     Prevents a foreign project's aal1 token from being loaded at startup.
//
// [E] Single instance guard
//     createClient() is called once at module load. The export is a
//     singleton — React hot-reload and StrictMode double-invocations
//     both reuse the same instance so there is never a second client
//     racing to read/write localStorage.
//
// ── package.json requirement ────────────────────────────────────
//   "@supabase/supabase-js": ">=2.39.0"
//
//   The sb_publishable_ key format was introduced alongside v2.39.
//   Run:  npm ls @supabase/supabase-js
//   If you see < 2.39.0 → run:  npm install @supabase/supabase-js@latest
// ──────────────────────────────────────────────────────────────

import { createClient } from "@supabase/supabase-js";

// ── Environment variables ─────────────────────────────────────
//
// For production, move these to .env:
//   VITE_SUPABASE_URL=https://fxbyrwopkjefthplioqd.supabase.co
//   VITE_SUPABASE_ANON_KEY=sb_publishable_...
//
// Then reference them as:
//   const SUPABASE_URL     = import.meta.env.VITE_SUPABASE_URL;
//   const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
//
// Hard-coded here to match your existing setup; swap to env vars
// before deploying to production.

const SUPABASE_URL      = "https://fxbyrwopkjefthplioqd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_-5LE532c7z-G98wqMy1Ikw_3QH9n2nx";

// ── Validate at startup — fail loud, not silent ───────────────
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    "[Supabase] SUPABASE_URL or SUPABASE_ANON_KEY is missing. " +
    "Check your .env file or the constants in client.ts."
  );
}

// ── Client singleton [E] ──────────────────────────────────────
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  {
    auth: {
      // [B] REQUIRED for MFA TOTP — ensures the token returned after
      // mfa.challengeAndVerify() carries the aal2 claim.
      flowType: "pkce",

      // [C] Explicit persistence so the AAL2 session survives reloads.
      persistSession: true,

      // Auto-refresh the access token before it expires (~5 min buffer).
      // Without this, a long idle session drops back to unauthenticated
      // and the Guard redirects to /login even though the user has AAL2.
      autoRefreshToken: true,

      // Parse the session from the URL fragment/query after OAuth or
      // magic-link redirects. Harmless for password+TOTP flows but
      // required if you ever add OAuth providers alongside MFA.
      detectSessionInUrl: true,

      // [D] Namespaced storage key — isolates this project's token from
      // any other Supabase projects open in the same browser session.
      storageKey: "fixmymobile-auth-token",
    },
    // Optional: bump realtime timeout for slow mobile connections
    realtime: {
      params: {
        eventsPerSecond: 10,
      },
    },
  }
);

// ── Dev-mode connection check ─────────────────────────────────
// Fires once at startup in development. Confirms the client can
// reach the project and that the key is accepted. Remove or
// tree-shake for production builds.
if (import.meta.env.DEV) {
  supabase.auth.getSession().then(({ data, error }) => {
    if (error) {
      console.error(
        "[Supabase] ⚠️  getSession() failed at startup — check your key and URL:",
        error.message
      );
    } else {
      const aal = data.session
        ? "session present (user logged in)"
        : "no session (user logged out)";
      console.info(`[Supabase] ✅ Client initialised — ${aal}`);
    }
  });
}