import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth/auth-context";
import { Mail, Lock, User, Eye, EyeOff, Copy, Check } from "lucide-react";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, any>) => ({
    redirect: search.redirect || "/",
  }),
  head: () => ({
    meta: [
      { title: "Authentication — Reba" },
      { name: "description", content: "Sign in or create your Reba account to start streaming." },
    ],
  }),
  component: AuthPage,
});

const DEFAULT_ADMIN = {
  email: "admin@streaming.local",
  password: "Admin@123456",
};

function AuthPage() {
  const navigate = useNavigate();
  const { login, signup, isLoading, error, clearError } = useAuth();
  const { redirect } = useSearch({ from: Route.id });

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    if (!email || !password) {
      setLocalError("Please fill in all fields");
      return;
    }

    try {
      await login(email, password);
      navigate({ to: redirect || "/" });
    } catch (err) {
      // Error is already set in auth context
      console.error('Login error:', err);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    if (!name || !email || !password) {
      setLocalError("Please fill in all fields");
      return;
    }

    if (password.length < 8) {
      setLocalError("Password must be at least 8 characters");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setLocalError("Please enter a valid email address");
      return;
    }

    try {
      await signup(email, password, name);
      navigate({ to: redirect || "/" });
    } catch (err) {
      // Error is already set in auth context
      console.error('Signup error:', err);
    }
  };

  const fillAdminCredentials = () => {
    setEmail(DEFAULT_ADMIN.email);
    setPassword(DEFAULT_ADMIN.password);
    setName("");
    setLocalError("");
    clearError();
    setMode("signin");
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-3xl bg-surface p-8 ring-1 ring-border shadow-2xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-black text-primary-foreground">
              R
            </div>
            <h1 className="mt-4 text-2xl font-black text-foreground">
              {mode === "signin" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {mode === "signin" ? "Sign in to keep streaming" : "Join Reba in seconds"}
            </p>
          </div>

          {/* Default Admin Credentials Info - Only show on signin */}
          {mode === "signin" && (
            <div className="mb-6 rounded-lg bg-blue-500/10 border border-blue-500/20 p-4">
              <p className="text-xs font-semibold text-blue-500 mb-3">📌 DEFAULT ADMIN CREDENTIALS</p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between bg-background p-2 rounded">
                  <span className="text-muted-foreground">
                    <span className="font-semibold">Email:</span> {DEFAULT_ADMIN.email}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(DEFAULT_ADMIN.email, "email")}
                    className="p-1 hover:bg-accent rounded transition-colors"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
                <div className="flex items-center justify-between bg-background p-2 rounded">
                  <span className="text-muted-foreground">
                    <span className="font-semibold">Password:</span> {DEFAULT_ADMIN.password}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(DEFAULT_ADMIN.password, "password")}
                    className="p-1 hover:bg-accent rounded transition-colors"
                  >
                    {copiedField === "password" ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={fillAdminCredentials}
                className="w-full mt-3 px-3 py-2 text-xs font-semibold bg-blue-500/20 hover:bg-blue-500/30 text-blue-500 rounded transition-colors"
              >
                Auto-fill Admin Credentials
              </button>
            </div>
          )}

          {/* Error Message */}
          {(localError || error) && (
            <div className="mb-6 rounded-lg bg-red-500/10 border border-red-500/20 p-4">
              <p className="text-sm text-red-500">{localError || error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={mode === "signin" ? handleSignIn : handleSignUp} className="space-y-3">
            {mode === "signup" && (
              <Field
                icon={User}
                placeholder="Full name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            )}

            <Field
              icon={Mail}
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div>
              <div className="flex items-center gap-3 rounded-xl bg-background px-4 py-3 ring-1 ring-border focus-within:ring-primary">
                <Lock className="h-4 w-4 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  {mode === "signin" ? "Signing in..." : "Creating account..."}
                </>
              ) : (
                mode === "signin" ? "Sign In" : "Create Account"
              )}
            </button>
          </form>

          {/* Toggle Mode */}
          <p className="mt-6 text-center text-xs text-muted-foreground">
            {mode === "signin" ? "Don't have an account? " : "Already have one? "}
            <button
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setLocalError("");
                clearError();
              }}
              className="font-semibold text-primary hover:underline"
            >
              {mode === "signin" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  ...props
}: { icon: typeof Mail } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-background px-4 py-3 ring-1 ring-border focus-within:ring-primary">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <input
        {...props}
        className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
      />
    </div>
  );
}
