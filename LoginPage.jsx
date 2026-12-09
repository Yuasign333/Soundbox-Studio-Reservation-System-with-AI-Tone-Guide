import { Lock, LogIn, Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MfaFlow } from "@/components/auth/MfaFlow";
import { MfaScreen } from "@/components/auth/MfaParts";
import { loginWithMfa } from "@/lib/authMfa";
import { safeReturnTo } from "@/lib/authReturnTo";

// The /login page. ?returnTo= (or the platform's ?from_url=) is where the visitor
// goes after signing in — the login gate and the MCP consent page send people here with it.
export function LoginPage() {
  const returnTo = safeReturnTo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [role, setRole] = useState("client");
  const [mfaChallenge, setMfaChallenge] = useState(null);
  const [signedIn, setSignedIn] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Enter your email address to log in.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("That email address is incomplete. Check it and try again.");
      return;
    }
    if (!password) {
      setError("Enter your password to log in.");
      return;
    }
    setBusy(true);
    try {
      const result = await loginWithMfa(email, password);
      if (result.mfa_required) {
        setMfaChallenge(result);
        return;
      }
      // The role stored on the account decides where it lands. The toggle above is
      // presentation only: it can never grant admin access or change the account's role.
      let destination = returnTo;
      let isAdmin = false;
      try {
        const me = await base44.auth.me();
        isAdmin = me?.role === "admin";
        const plain = !returnTo || returnTo === "/" || returnTo === "/start";
        if (plain) destination = isAdmin ? "/admin" : "/start";
      } catch {
        // keep the resolved return path
      }
      // A mismatch is explained, never silently ignored.
      if ((role === "admin" && !isAdmin) || (role === "client" && isAdmin)) {
        setSignedIn({ isAdmin, destination });
        setBusy(false);
        return;
      }
      // A hard redirect: the app re-initializes with the new session.
      window.location.href = destination;
    } catch (err) {
      setError(err.message || "Invalid email or password");
      setBusy(false);
    }
  }

  // The second sign-in step (authenticator app or text message) replaces the whole page.
  if (mfaChallenge) return <MfaScreen><MfaFlow challenge={mfaChallenge} returnTo={returnTo} /></MfaScreen>;

  // Signed in, but the chosen tab is not this account's role: say so and offer the right place.
  if (signedIn) {
    return (
      <AuthLayout
        icon={LogIn}
        title="Signed in"
        subtitle={signedIn.isAdmin ? "This is an admin account" : "This is a client account"}
      >
        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
          {signedIn.isAdmin
            ? "Admins work in the studio dashboard. Continue to open it."
            : "Clients book rooms from the client home. Continue to open it."}
        </p>
        <Button
          className="h-12 w-full"
          onClick={() => {
            window.location.href = signedIn.destination;
          }}
        >
          Continue
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout icon={LogIn} title="Welcome back" subtitle="Choose how you are signing in">
      <div className="mb-5 grid grid-cols-2 gap-1 rounded-full border border-border p-1">
        {[
          ["client", "I'm a Client"],
          ["admin", "I'm an Admin"],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setRole(value);
              setError("");
            }}
            className={
              role === value
                ? "rounded-full bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
                : "rounded-full px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
            }
          >
            {label}
          </button>
        ))}
      </div>
      {role === "admin" && (
        <p className="mb-4 rounded-xl border border-border bg-secondary/30 px-3 py-2 text-xs text-muted-foreground">
          Admin access is given by the studio owner. You land in the dashboard that matches your
          account's role, whichever option you pick.
        </p>
      )}
      <AuthError>{error}</AuthError>
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="login-email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="login-email" type="email" autoComplete="email" autoFocus placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 pl-10" required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="login-password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="login-password" type="password" autoComplete="current-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 pl-10" required />
          </div>
        </div>
        <SubmitButton busy={busy} busyLabel="Logging in...">
          Log in
        </SubmitButton>
      </form>
      {/* Only clients can sign themselves up: an admin account is made by the studio owner. */}
      {role === "client" && (
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <AuthLink to="/register" returnTo={returnTo}>
            Create one
          </AuthLink>
        </p>
      )}
      <p className="mt-4 text-center text-xs">
        <Link to="/" className="text-muted-foreground hover:text-foreground">
          Back to studio site
        </Link>
      </p>
    </AuthLayout>
  );
}
