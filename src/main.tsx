// src/main.tsx
// ──────────────────────────────────────────────────────────────
// FixMyMobile — Application Entry Point
//
// ── Architecture check ─────────────────────────────────────────
//
// Provider ORDER matters. The correct nesting (from App.tsx) is:
//
//   QueryClientProvider          ← outermost, no routing dependency
//     TooltipProvider
//       BrowserRouter            ← routing context established here
//         AuthProvider           ← can call navigate(), reads location
//           Routes / SecureGuard ← consumes both routing + auth
//
// main.tsx intentionally has NO providers — they all live in
// App.tsx. This is correct. Do NOT add BrowserRouter or
// AuthProvider here; doubling them causes context mismatches
// where useNavigate() / useAuth() read from the wrong instance.
//
// ── StrictMode note ────────────────────────────────────────────
//
// React.StrictMode in development intentionally mounts every
// component TWICE to surface side-effect bugs. For Supabase MFA
// this matters: two mount cycles would fire the mfaInitRef
// useEffect in Login.tsx twice. The ref guard (mfaInitRef) in
// Login.tsx already handles this, BUT only if the Supabase client
// singleton is stable (it is — client.ts exports one instance).
//
// StrictMode is therefore SAFE to use here. It is kept enabled
// because it catches real bugs (missing cleanup, deprecated APIs)
// that would otherwise surface in production. If you ever see a
// genuine double-enroll error despite the ref guard, disable it
// temporarily to confirm StrictMode is the cause, then fix the
// underlying useEffect cleanup rather than leaving it disabled.
//
// ── Race condition check ───────────────────────────────────────
//
// There is NO race condition between BrowserRouter and AuthProvider
// in this setup because:
//   1. AuthProvider is nested INSIDE BrowserRouter (see App.tsx).
//   2. Supabase's onAuthStateChange fires asynchronously — the first
//      event is always processed AFTER the initial render cycle.
//   3. AuthContext sets loading=true until the first session is
//      resolved, and SecureRouteGuard renders a spinner during that
//      window. The router never receives a navigation command while
//      auth state is still pending.
// ──────────────────────────────────────────────────────────────

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// ── Root element guard ────────────────────────────────────────
// Fail loudly if #root is missing rather than crashing with a
// cryptic "Cannot read properties of null" error.
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(
    "[main.tsx] Could not find #root element. " +
    "Check that your index.html contains <div id=\"root\"></div>."
  );
}

// ── Mount ─────────────────────────────────────────────────────
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);