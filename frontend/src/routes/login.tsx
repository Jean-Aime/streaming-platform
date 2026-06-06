import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/context";
import { Mail, Lock, Eye, EyeOff, Copy, Check } from "lucide-react";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, any>) => ({
    redirect: search.redirect || "/",
  }),
  head: () => ({
    meta: [
      { title: "Login — Reba" },
      { name: "description", content: "Sign in to your Reba account" },
    ],
  }),
  component: LoginPage,
});

const DEFAULT_ADMIN = {
  email: "admin@streaming.local",
  password: "Admin@123456",
};

function LoginPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuth();
  const { redirect } = useSearch({ from: Route.id });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    if (!email || !password) {
      setLocalError("Please fill in all fields");
      return;
    }

    try {
      await login(email, password);
      navigate({ to: redirect || "/admin/dashboard" });
    } catch (err) {
      setLocalError(error || "Login failed");
    }
  };

  const fillAdminCredentials = () => {
    setEmail(DEFAULT_ADMIN.email);
    setPassword(DEFAULT_ADMIN.password);
    setLocalError("");
    clearError();
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-surface border border-border rounded-2xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary mx-auto mb-4">
              <span className="text-lg font-bold text-primary-foreground">S</span>
            </div>
            <h1 className="text-3xl font-black text-foreground">Reba</h1>
            <p className="text-sm text-muted-foreground mt-2">Sign in to your account</p>
          </div>

          {/* Default Credentials Info */}
          <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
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

          {/* Error Message */}
          {(localError || error) && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-sm text-red-500">{localError || error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-border bg-background accent-primary"
                />
                <span className="text-sm text-muted-foreground">Remember me</span>
              </label>
              <a href="#" className="text-sm text-primary hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-semibold py-2.5 rounded-lg transition-colors mt-6"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-surface text-muted-foreground">Or</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2.5 border border-border rounded-lg hover:bg-surface/50 transition-colors">
              <span className="text-xl">G</span>
              <span className="text-sm font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-2.5 border border-border rounded-lg hover:bg-surface/50 transition-colors">
              <span className="text-xl">f</span>
              <span className="text-sm font-medium">Facebook</span>
            </button>
          </div>

          {/* Signup Link */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <a href="/signup" className="text-primary hover:underline font-semibold">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
