import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign In — Reba" },
      { name: "description", content: "Sign in or create your Reba account to start streaming." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-surface p-8 ring-1 ring-border">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-lg font-black text-primary-foreground">
            R
          </div>
          <h1 className="mt-4 text-2xl font-black text-foreground">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "signin" ? "Sign in to keep streaming" : "Join Reba in seconds"}
          </p>
        </div>

        <form className="space-y-3">
          {mode === "signup" && (
            <Field icon={User} placeholder="Full name" type="text" />
          )}
          <Field icon={Mail} placeholder="Email" type="email" />
          <Field icon={Lock} placeholder="Password" type="password" />

          <button type="button" className="mt-2 w-full rounded-xl bg-primary py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90">
            {mode === "signin" ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          {mode === "signin" ? "Don't have an account? " : "Already have one? "}
          <button
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="font-semibold text-primary hover:underline"
          >
            {mode === "signin" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}

function Field({ icon: Icon, ...props }: { icon: typeof Mail } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-background px-4 py-3 ring-1 ring-border focus-within:ring-primary">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <input {...props} className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none" />
    </div>
  );
}
