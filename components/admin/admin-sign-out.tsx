"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

export function AdminSignOut({ label }: { label: string }) {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={signOut}
      className="moroccan-corners-sm mt-4 flex min-h-11 w-full items-center gap-2 px-3 text-sm text-[color:var(--muted)] transition hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
    >
      <LogOut size={17} className="text-[color:var(--gold)]" />
      {label}
    </button>
  );
}
