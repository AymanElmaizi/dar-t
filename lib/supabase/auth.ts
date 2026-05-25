import { redirect } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import type { AdminUser } from "@/types/database";
import { createClient } from "./server";
import { hasSupabaseEnv } from "./env";

export async function getCurrentAdmin(): Promise<AdminUser | null> {
  if (!hasSupabaseEnv()) return null;

  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data } = await supabase
    .from("admins")
    .select("id, full_name, role, active, created_at")
    .eq("id", user.id)
    .eq("active", true)
    .maybeSingle();

  return (data as AdminUser | null) ?? null;
}

export async function requireAdmin(locale: Locale) {
  const admin = await getCurrentAdmin();
  if (!admin) redirect(`/${locale}/admin/login`);
  return admin;
}
