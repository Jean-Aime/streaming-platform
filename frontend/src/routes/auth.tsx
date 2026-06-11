import { createFileRoute, useNavigate, useSearch, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth/auth-context";
import { Mail, Lock, User, Eye, EyeOff, Copy, Check, ShieldCheck, UserCircle2 } from "lucide-react";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, any>) => ({
    redirect: (search.redirect as string) || "",
  }),
  head: () => ({
    meta: [
      { title: "Sign In — Streaming Platform" },
      { name: "description", content: "Sign in or create your account to start streaming." },
    ],
  }),
  component: AuthPage,
});

// ─── Default credentials (shown only in dev / localhost) ──────────────────────
const IS_DEV = import.meta.env.DEV || (import.meta.env.VITE_API_URL ?? "").includes("localhost");

const DEFAULT_CREDENTIALS = [
  {
    label:    "Admin",
    email:    "admin@streaming.local",
    password: "Admin@123456",
    hint:     "Full admin panel access",
    icon:     ShieldCheck,
    iconColor: "text-amber-500",
    badgeColor: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  },
  {
    label:    "Demo User",
    email:    "demo@streaming.local",
    password: "User@123456",
    hint:     "Regular viewer account",
    icon:     UserCircle2,
    iconColor: "text-blue-500",
    badgeColor: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  },
] as const;

// ─── Role-aware navigation helper ─────────────────────────────────────────────
/**
 * Returns the correct destination after a successful login:
 *  - Admin   → /admin/dashboard  (unless a specific redirect was requested)
 *  - User    → /                 (or the requested redirect path)
 */
function destinationAfterLogin(role: string, requestedRedirect: string): string {
  const isAdminRedirect = requestedRedirect.startsWith("/admin");

  if (role === "admin") {
    // Admin always goes to the dashboard unless they were specifically
    // redirected from another page (e.g. a deep-link the user bookmarked)
    return requestedRedirect && requestedRedirect !== "/" && isAdminRedirect
      ? requestedRedirect
      : "/admin/dashboard";
  }

  // Regular user — honour the requested redirect or fall back to home
  return requestedRedirect && requestedRedirect !== "/" ? requestedRedirect : "/";
}

// ─── Component ────────────────────────────────────────────────────────────────
function AuthPage() {
  const navigate   = useNavigate();
  const { login, signup, isLoading, error, clearError } = useAuth();
  const { redirect: requestedRedirect } = useSearch({ from: Route.id });

  const [mode, setMode]                 = useState<"signin" | "signup">("signin");
  const [email, setEmail]               = useState("");
  const [password, setPassword]         = useState("");
  const [name, setName]                 = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError]     = useState("");
  const [copied, setCopied]             = useState<string | null>(null);

  // ── One-click credential fill ──────────────────────────────────────────────
  const useCredential = (cred: typeof DEFAULT_CREDENTIALS[number]) => {
    setEmail(cred.email);
    setPassword(cred.password);
    setMode("signin");
    setLocalError("");
    clearError();
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  // ── Sign-in handler ────────────────────────────────────────────────────────
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    if (!email.trim()) { setLocalError("Please enter your email"); return; }
    if (!password)      { setLocalError("Please enter your password"); return; }

    try {
      // login() now returns the User object so we can inspect the role immediately
      const loggedInUser = await login(email.trim(), password);

      // ── Role-based navigation ──
      const destination = destinationAfterLogin(loggedInUser.role, requestedRedirect ?? "");
      navigate({ to: destination as any });
    } catch {
      // Error message is already set inside login() via setError()
    }
  };

  // ── Sign-up handler ────────────────────────────────────────────────────────
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    if (!name.trim())    { setLocalError("Please enter your name"); return; }
    if (!email.trim())   { setLocalError("Please enter your email"); return; }
    if (!password)       { setLocalError("Please enter a password"); return; }
    if (password.length < 8) { setLocalError("Password must be at least 8 characters"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setLocalError("Please enter a valid email address");
      return;
    }

    try {
      // New users are always regular users — navigate to home
      await signup(email.trim(), password, name.trim());
      navigate({ to: "/" });
    } catch {
      // Error already set in context
    }
  };

  // ── Switch mode ────────────────────────────────────────────────────────────
  const switchMode = () => {
    setMode((m) => (m === "signin" ? "signup" : "signin"));
    setLocalError("");
    clearError();
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 px-4 py-12">
      <div className="w-full max-w-md space-y-4">

        {/* ── Default Credentials Panel (dev/localhost only) ── */}
        {IS_DEV && mode === "signin" && (
          <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
              🔑 Quick Login — Default Credentials
            </p>
            <div className="space-y-2">
              {DEFAULT_CREDENTIALS.map((cred) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={cred.label}
                    className="flex items-center gap-3 rounded-xl bg-background px-3 py-2.5 ring-1 ring-border"
                  >
                    {/* Icon */}
                    <Icon className={`h-5 w-5 flex-shrink-0 ${cred.iconColor}`} />

                    {/* Labels */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${cred.badgeColor}`}>
                          {cred.label}
                        </span>
                        <span className="truncate text-xs text-muted-foreground">{cred.email}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-muted-foreground/60">{cred.hint}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => copyToClipboard(cred.password, cred.label)}
                        className="rounded p-1 text-muted-foreground hover:text-foreground transition-colors"
                        title={`Copy ${cred.label} password`}
                        aria-label={`Copy ${cred.label} password`}
                      >
                        {copied === cred.label
                          ? <Check className="h-3.5 w-3.5 text-green-500" />
                          : <Copy className="h-3.5 w-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => useCredential(cred)}
                        className="rounded-lg bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-foreground hover:bg-primary/90 transition-colors"
                      >
                        Use →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[10px] text-muted-foreground/50">
              Credentials panel is hidden in production builds.
            </p>
          </div>
        )}

        {/* ── Main Auth Card ── */}
        <div className="rounded-3xl bg-surface p-8 ring-1 ring-border shadow-2xl">

          {/* Logo + Heading */}
          <div className="mb-7 text-center">
            <Link
              to="/"
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-xl font-black text-primary-foreground hover:bg-primary/90 transition-colors"
              aria-label="Go to homepage"
            >
              S
            </Link>
            <h1 className="mt-4 text-2xl font-black text-foreground">
              {mode === "signin" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {mode === "signin"
                ? "Sign in to continue streaming"
                : "Join us — it's completely free"}
            </p>
          </div>

          {/* Error Banner */}
          {(localError || error) && (
            <div className="mb-5 flex items-start gap-2 rounded-xl border border-destructive/25 bg-destructive/10 p-3">
              <span className="mt-0.5 text-destructive text-sm">⚠</span>
              <p className="text-sm text-destructive">{localError || error}</p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={mode === "signin" ? handleSignIn : handleSignUp}
            className="space-y-3"
            noValidate
          >
            {mode === "signup" && (
              <FormField
                icon={User}
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                aria-label="Full name"
              />
            )}

            <FormField
              icon={Mail}
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              aria-label="Email address"
            />

            {/* Password field with show/hide toggle */}
            <div className="flex items-center gap-3 rounded-xl bg-background px-4 py-3 ring-1 ring-border focus-within:ring-primary transition-all">
              <Lock className="h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                aria-label="Password"
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {/* Forgot password link */}
            {mode === "signin" && (
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-xs text-primary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-1 w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  <span>{mode === "signin" ? "Signing in…" : "Creating account…"}</span>
                </>
              ) : (
                mode === "signin" ? "Sign In" : "Create Account"
              )}
            </button>
          </form>

          {/* Mode switch */}
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
            <button
              type="button"
              onClick={switchMode}
              className="font-semibold text-primary hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              {mode === "signin" ? "Sign up free" : "Sign in"}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}

// ─── Reusable input field ──────────────────────────────────────────────────────
function FormField({
  icon: Icon,
  ...props
}: { icon: React.ElementType } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-background px-4 py-3 ring-1 ring-border focus-within:ring-primary transition-all">
      <Icon className="h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden />
      <input
        {...props}
        className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
    </div>
  );
}
