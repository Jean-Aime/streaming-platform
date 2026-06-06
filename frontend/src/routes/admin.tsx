import { createFileRoute } from "@tanstack/react-router";
import { AdminLayout } from "./admin.layout";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel — Reba" },
      { name: "description", content: "Reba streaming platform admin control center" },
    ],
  }),
  component: AdminLayout,
});
