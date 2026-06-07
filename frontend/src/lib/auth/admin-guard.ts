import { redirect } from "@tanstack/react-router";

export async function requireAdminAuth() {
  const auth = localStorage.getItem("auth");
  
  if (!auth) {
    throw redirect({
      to: "/auth",
      search: { redirect: "/admin/dashboard" },
    });
  }

  try {
    const { token } = JSON.parse(auth);
    if (!token) {
      throw redirect({
        to: "/auth",
        search: { redirect: "/admin/dashboard" },
      });
    }
  } catch (error) {
    throw redirect({
      to: "/auth",
      search: { redirect: "/admin/dashboard" },
    });
  }
}
