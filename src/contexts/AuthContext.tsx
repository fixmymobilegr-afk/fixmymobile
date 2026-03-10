// src/contexts/AuthContext.tsx
// ──────────────────────────────────────────────────────────────
// FixMyMobile — AAL2-aware Authentication Context
//
// Provides:
//   user          → Supabase User | null
//   loading       → true while session + AAL level are being resolved
//   aalLevel      → "aal1" | "aal2" | null
//   isAal2        → convenience boolean (aalLevel === "aal2")
//   signOut       → clears session and redirects to /login
//   refreshAal    → call after a successful MFA challenge to re-check level
//
// ── Critical fix (DEADLOCK) ────────────────────────────────────
//
// The Supabase JS v2 client processes onAuthStateChange listeners
// synchronously before resolving the Promise returned by methods
// like signInWithPassword. If the listener is async and awaits
// anything (e.g. fetchAal → getAuthenticatorAssuranceLevel), the
// client stalls waiting for the listener to complete — which in
// turn is waiting for a Supabase network call that the client
// itself cannot dispatch until the listener finishes. Deadlock.
//
// Rule: onAuthStateChange callbacks MUST be synchronous (no async,
// no await). Any async follow-up work is fire-and-forgot with void.
//
// ── What changed ──────────────────────────────────────────────
//
// [F] onAuthStateChange callback is now a plain synchronous function.
//     All `await fetchAal()` calls inside it became `void fetchAal()`.
//     This unblocks signInWithPassword immediately so Login.tsx can
//     proceed to routeToMfa() without waiting for the listener.
//
// [G] initSession no longer awaits fetchAal() inline — it fires it
//     as a void call so the initial setLoading(false) is not gated
//     on a second network round-trip to getAuthenticatorAssuranceLevel.
//     AAL state will arrive shortly after and trigger a re-render.
//
// Everything else (types, signOut, refreshAal, hook) is unchanged.
// ──────────────────────────────────────────────────────────────

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

// ── Types ────────────────────────────────────────────────────
type AalLevel = "aal1" | "aal2" | null;

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  aalLevel: AalLevel;
  isAal2: boolean;
  signOut: () => Promise<void>;
  refreshAal: () => Promise<void>;
}

// ── Context ──────────────────────────────────────────────────
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// ── Provider ─────────────────────────────────────────────────
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user,     setUser]     = useState<User | null>(null);
  const [aalLevel, setAalLevel] = useState<AalLevel>(null);
  const [loading,  setLoading]  = useState(true);

  // ── Fetch the current AAL level from Supabase ────────────
  // This is always async — it makes a network call.
  // It must NEVER be awaited inside onAuthStateChange (see [F]).
  const fetchAal = useCallback(async () => {
    try {
      const { data, error } =
        await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (error) {
        console.error("[AuthContext] AAL fetch error:", error.message);
        setAalLevel(null);
      } else {
        // currentLevel reflects what the live JWT actually grants.
        setAalLevel(data.currentLevel as AalLevel);
      }
    } catch (err) {
      console.error("[AuthContext] Unexpected AAL error:", err);
      setAalLevel(null);
    }
  }, []);

  // ── Initialise on mount ──────────────────────────────────
  useEffect(() => {
    let mounted = true;

    const initSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!mounted) return;

        if (session?.user) {
          setUser(session.user);
          // [G] Fire-and-forget: don't block setLoading(false) on a
          //     second network round-trip. AAL will arrive shortly and
          //     trigger a re-render. The loading gate only needs the
          //     session check to complete.
          void fetchAal();
        }
      } catch (err) {
        console.error("[AuthContext] Init error:", err);
      } finally {
        // Unblock the app as soon as the session is known, regardless
        // of whether the AAL check has finished yet.
        if (mounted) setLoading(false);
      }
    };

    initSession();

    // ── [F] Synchronous listener — no async, no await ────────
    //
    // Supabase dispatches this callback synchronously during its own
    // internal token-exchange logic. If this callback awaits anything,
    // the client deadlocks and signInWithPassword never resolves on
    // the caller's side. All async follow-up uses `void` (fire-and-forget).
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

      if (session?.user) {
        setUser(session.user);

        // Re-evaluate AAL on relevant events.
        // void = fire-and-forget, does NOT block this callback.
        if (
          event === "SIGNED_IN"               ||
          event === "TOKEN_REFRESHED"         ||
          event === "MFA_CHALLENGE_VERIFIED"
        ) {
          void fetchAal();
        }
      } else {
        setUser(null);
        setAalLevel(null);
      }

      // Mark loading complete on every event. This is synchronous —
      // the AAL state may still be null and will update via void fetchAal().
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [fetchAal]);

  // ── Public API ───────────────────────────────────────────
  const signOut = useCallback(async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error("[AuthContext] Sign-out error:", err);
    } finally {
      setUser(null);
      setAalLevel(null);
    }
  }, []);

  // refreshAal is called explicitly by Login.tsx after a successful
  // MFA verify. It is safe to await here because it is called from
  // event handlers in Login.tsx, NOT from inside onAuthStateChange.
  const refreshAal = useCallback(async () => {
    console.log("[AuthContext] refreshAal called — fetching AAL…");
    await fetchAal();
    console.log("[AuthContext] refreshAal complete — aalLevel updated");
  }, [fetchAal]);

  const value: AuthContextValue = {
    user,
    loading,
    aalLevel,
    isAal2: aalLevel === "aal2",
    signOut,
    refreshAal,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// ── Hook ─────────────────────────────────────────────────────
export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
};
