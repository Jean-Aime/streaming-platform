import { createFileRoute } from "@tanstack/react-router";
import { AdminLayout } from "./admin.layout";
import { requireAdminAuth } from "@/lib/auth/admin-guard";

export const Route = createFileRoute("/admin")({
  beforeLoad: async () => {
    // Root admin guard — applies to all /admin/* routes via parent route
    await requireAdminAuth();
  },
  head: () => ({
    meta: [
      { title: "Admin Panel — Streaming Platform" },
      { name: "description", content: "Streaming platform admin control center" },
    ],
  }),
  component: AdminLayout,
});
