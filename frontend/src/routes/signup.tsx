import { createFileRoute, redirect } from "@tanstack/react-router";

// /signup redirects to /auth — single unified auth flow
export const Route = createFileRoute("/signup")({
  beforeLoad: () => {
    throw redirect({ to: "/auth", search: { redirect: "/" } });
  },
  component: () => null,
});
