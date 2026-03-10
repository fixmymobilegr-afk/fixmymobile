// src/pages/Login.tsx
// ──────────────────────────────────────────────────────────────
// Two-step login: Password → TOTP/MFA Challenge
//
// Step 1 — Email + password  (produces AAL1 session)
// Step 2 — TOTP code         (upgrades session to AAL2)
//
// If the user navigates here with state.requireMfa = true
// (redirected from ProtectedRoute), we skip straight to step 2.
// ──────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Smartphone, Loader2, AlertCircle, ShieldCheck, KeyRound } from "lucide-react";

type LoginStep = "password" | "mfa";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();

  // Detect if we were redirected here specifically for MFA upgrade
  const requireMfaImmediately =
    (location.state as { requireMfa?: boolean } | null)?.requireMfa === true;

  const [step, setStep] = useState<LoginStep>(
    requireMfaImmediately ? "mfa" : "password"
  );

  // Step 1 fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Step 2 fields
  const [totpCode, setTotpCode] = useState("");
  const [factorId, setFactorId] = useState<string | null>(null);
  const [challengeId, setChallengeId] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ── If redirected for MFA, immediately start a challenge ──
  useEffect(() => {
    if (requireMfaImmediately) {
      startMfaChallenge();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Step 1: Password login ─────────────────────────────────
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error: signInError } = await signIn(email, password);
      if (signInError) {
        setError("Λάθος email ή κωδικός πρόσβασης");
        return;
      }

      // Check if any MFA factors are enrolled
      const { data: factorsData, error: factorsError } =
        await supabase.auth.mfa.listFactors();

      if (factorsError) {
        setError("Σφάλμα κατά τον έλεγχο MFA");
        return;
      }

      const enrolledTotp = factorsData?.totp ?? [];

      if (enrolledTotp.length === 0) {
        // No MFA enrolled — this should not happen in production
        // (users should be forced to enroll via Supabase dashboard).
        // For now, navigate but ProtectedRoute will block them.
        navigate("/management-panel", { replace: true });
        return;
      }

      // MFA enrolled → proceed to TOTP challenge
      await startMfaChallenge(enrolledTotp[0].id);
    } finally {
      setLoading(false);
    }
  };

  // ── Start MFA challenge (gets a challengeId from Supabase) ──
  const startMfaChallenge = async (fId?: string) => {
    setLoading(true);
    setError("");

    try {
      // If we weren't given a factorId, fetch it
      let resolvedFactorId = fId;
      if (!resolvedFactorId) {
        const { data: factorsData, error: factorsError } =
          await supabase.auth.mfa.listFactors();
        if (factorsError || !factorsData?.totp?.length) {
          setError(
            "Δεν βρέθηκε παράγοντας MFA. Επικοινωνήστε με τον διαχειριστή."
          );
          return;
        }
        resolvedFactorId = factorsData.totp[0].id;
      }

      setFactorId(resolvedFactorId);

      const { data: challengeData, error: challengeError } =
        await supabase.auth.mfa.challenge({ factorId: resolvedFactorId });

      if (challengeError || !challengeData) {
        setError("Αποτυχία εκκίνησης MFA challenge: " + challengeError?.message);
        return;
      }

      setChallengeId(challengeData.id);
      setStep("mfa");
    } finally {
      setLoading(false);
    }
  };

  // ── Step 2: TOTP verification ──────────────────────────────
  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!factorId || !challengeId) {
      setError("Λείπουν δεδομένα challenge. Παρακαλώ ξαναδοκιμάστε.");
      return;
    }

    const code = totpCode.replace(/\s/g, "");
    if (!/^\d{6}$/.test(code)) {
      setError("Ο κωδικός MFA πρέπει να είναι 6 ψηφία");
      return;
    }

    setLoading(true);
    try {
      const { error: verifyError } = await supabase.auth.mfa.verify({
        factorId,
        challengeId,
        code,
      });

      if (verifyError) {
        setError("Λάθος κωδικός MFA. Παρακαλώ ξαναδοκιμάστε.");
        setTotpCode("");
        return;
      }

      // Session is now AAL2 — navigate to the panel
      const destination =
        (location.state as { from?: { pathname: string } } | null)?.from
          ?.pathname ?? "/management-panel";

      navigate(destination, { replace: true });
    } finally {
      setLoading(false);
    }
  };

  // ── Render ─────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <meta name="robots" content="noindex, nofollow" />

      <Card className="w-full max-w-md bg-card border-border">
        {/* Header */}
        <CardHeader className="text-center space-y-4 pb-2">
          <div className="flex items-center justify-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10 glow-cyan-sm">
              {step === "password" ? (
                <Smartphone className="h-8 w-8 text-primary" />
              ) : (
                <ShieldCheck className="h-8 w-8 text-primary" />
              )}
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gradient">FixMyMobile</h1>
            <p className="text-muted-foreground text-sm mt-1">
              {step === "password"
                ? "Πίνακας Διαχείρισης"
                : "Επαλήθευση Ταυτότητας (MFA)"}
            </p>
          </div>

          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 pt-1">
            <div
              className={`h-2 w-2 rounded-full transition-colors ${
                step === "password" ? "bg-primary" : "bg-primary/30"
              }`}
            />
            <div
              className={`h-2 w-2 rounded-full transition-colors ${
                step === "mfa" ? "bg-primary" : "bg-primary/30"
              }`}
            />
          </div>
        </CardHeader>

        <CardContent className="pt-4">
          {/* ── STEP 1: Password ─────────────────────────── */}
          {step === "password" && (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@fixmymobile.gr"
                  required
                  className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground">
                  Κωδικός Πρόσβασης
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                Σύνδεση
              </Button>
            </form>
          )}

          {/* ── STEP 2: TOTP / MFA ───────────────────────── */}
          {step === "mfa" && (
            <form onSubmit={handleMfaSubmit} className="space-y-4">
              {/* Instructional banner */}
              <div className="flex items-start gap-3 p-3 rounded-lg bg-primary/10 border border-primary/20">
                <KeyRound className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm text-foreground leading-relaxed">
                  Ανοίξτε την εφαρμογή authenticator σας (π.χ.{" "}
                  <strong>Google Authenticator</strong>) και εισάγετε τον
                  6-ψήφιο κωδικό που εμφανίζεται.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="totp" className="text-foreground">
                  Κωδικός MFA (6 ψηφία)
                </Label>
                <Input
                  id="totp"
                  type="text"
                  inputMode="numeric"
                  pattern="\d{6}"
                  maxLength={6}
                  value={totpCode}
                  onChange={(e) =>
                    setTotpCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="123456"
                  required
                  autoFocus
                  className="bg-muted border-border text-foreground placeholder:text-muted-foreground text-center text-2xl tracking-widest font-mono"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 text-destructive text-sm">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading || totpCode.length !== 6}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <ShieldCheck className="h-4 w-4 mr-2" />
                )}
                Επαλήθευση
              </Button>

              {/* Back link (only shown when not in "requireMfa" redirect mode) */}
              {!requireMfaImmediately && (
                <Button
                  type="button"
                  variant="ghost"
                  className="w-full text-muted-foreground"
                  onClick={() => {
                    setStep("password");
                    setError("");
                    setTotpCode("");
                  }}
                >
                  ← Πίσω στη σύνδεση
                </Button>
              )}
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
