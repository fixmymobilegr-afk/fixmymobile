// src/App.tsx
import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import Index from "./pages/Index";
import Login from "./pages/Login";
import ManagementPanel from "./pages/ManagementPanel";
import NotFound from "./pages/NotFound";
import { Loader2 } from "lucide-react";

// ──────────────────────────────────────────────────────────────
// AAL2-enforcing ProtectedRoute
//
// States:
//   loading       → spinner
//   no session    → redirect /login
//   session+aal1  → redirect /login?mfa=1  (MFA challenge)
//   session+aal2  → render children ✓
// ──────────────────────────────────────────────────────────────
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  const location = useLocation();
  const [aalLoading, setAalLoading] = useState(true);
  const [isAal2, setIsAal2] = useState(false);

  useEffect(() => {
    if (authLoading) return; // wait for auth context to resolve

    if (!user) {
      setAalLoading(false);
      return;
    }

    const checkAal = async () => {
      try {
        const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
        if (error) {
          console.error("[ProtectedRoute] AAL check error:", error.message);
          setIsAal2(false);
        } else {
          // currentLevel is what the current token grants;
          // nextLevel is what is available if MFA is enrolled.
          setIsAal2(data.currentLevel === "aal2");
        }
      } catch (e) {
        console.error("[ProtectedRoute] Unexpected AAL error:", e);
        setIsAal2(false);
      } finally {
        setAalLoading(false);
      }
    };

    checkAal();
  }, [user, authLoading]);

  // ── Loading spinner ──────────────────────────────────────
  if (authLoading || aalLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // ── No session → Login ───────────────────────────────────
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // ── Authenticated but only AAL1 → MFA challenge ──────────
  if (!isAal2) {
    return (
      <Navigate
        to="/login"
        state={{ from: location, requireMfa: true }}
        replace
      />
    );
  }

  // ── Full AAL2 access ─────────────────────────────────────
  return <>{children}</>;
};

// ──────────────────────────────────────────────────────────────
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/management-panel"
              element={
                <ProtectedRoute>
                  <ManagementPanel />
                </ProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
