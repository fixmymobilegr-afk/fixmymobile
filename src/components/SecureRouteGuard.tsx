// src/components/SecureRouteGuard.tsx
// ──────────────────────────────────────────────────────────────
// FixMyMobile — Fortress-Level Route Guard
//
// Protects the /management-panel (and any other wrapped route) by
// requiring a fully-verified AAL2 session.
//
// Decision tree:
//   loading        → full-screen spinner
//   no user        → redirect to /login
//   user + aal2    → render children ✓
//   user + aal1    → redirect to /login?mfa=challenge
//
// ── Why this is simpler than before ────────────────────────────
//
// The previous version called listFactors() here to decide whether
// to send ?mfa=challenge or ?mfa=enroll. That duplicated the same
// logic already in Login's routeToMfa() and introduced a race:
// if the factor was "unverified", the Guard sent ?mfa=enroll →
// Login called enroll() → Supabase rejected "factor already exists"
// → Guard re-evaluated → infinite loop.
//
// Fix: the Guard's only job is "is this user AAL2?"
//   YES  → allow access
//   NO   → send to /login?mfa=challenge
//
// Login's routeToMfa() then calls listFactors() authoritatively and
// decides challenge vs enroll from there. Single source of truth,
// no duplicate classification, no loop.
// ──────────────────────────────────────────────────────────────

import { Navigate, useLocation } from "react-router-dom";
import { Loader2, ShieldCheck } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface SecureRouteGuardProps {
  children: React.ReactNode;
}

const SecureRouteGuard = ({ children }: SecureRouteGuardProps) => {
  const { user, loading: authLoading, isAal2 } = useAuth();
  const location = useLocation();

  // ── Loading — wait for AuthContext to initialise ─────────
  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-3">
        <div className="p-3 rounded-full bg-primary/10">
          <ShieldCheck className="h-8 w-8 text-primary" />
        </div>
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Επαλήθευση ασφαλείας…</p>
      </div>
    );
  }

  // ── No session ───────────────────────────────────────────
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // ── Full AAL2 clearance ──────────────────────────────────
  if (isAal2) {
    return <>{children}</>;
  }

  // ── AAL1 — has session but not yet MFA-verified ──────────
  // Always send to challenge. Login's routeToMfa() will call
  // listFactors() and decide challenge vs enroll from there.
  return (
    <Navigate
      to="/login?mfa=challenge"
      state={{ from: location, requireMfa: true }}
      replace
    />
  );
};

export default SecureRouteGuard;
