"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { Button } from "@/components/button";
import { createClient } from "@/lib/supabase/browser";
import type { Locale } from "@/lib/i18n";

export function LoginForm({ locale, enabled }: { locale: Locale; enabled: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled) {
      setError("Supabase environment variables are missing.");
      return;
    }

    setLoading(true);
    setError(null);
    const formData = new FormData(event.currentTarget);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: String(formData.get("email")),
      password: String(formData.get("password"))
    });

    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.push(searchParams.get("next") ?? `/${locale}/admin/dashboard`);
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="moroccan-corners mx-auto grid max-w-md gap-4 border border-[color:var(--line)] bg-[color:var(--surface)] p-5 md:p-7">
      <LockKeyhole size={24} className="text-[color:var(--gold)]" />
      <label className="grid gap-2 text-sm font-medium">
        Email
        <input
          name="email"
          type="email"
          required
          className="moroccan-corners-sm min-h-12 border border-[color:var(--line)] bg-[color:var(--background)] px-4 outline-none focus:border-[color:var(--gold)]"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Password
        <input
          name="password"
          type="password"
          required
          className="moroccan-corners-sm min-h-12 border border-[color:var(--line)] bg-[color:var(--background)] px-4 outline-none focus:border-[color:var(--gold)]"
        />
      </label>
      <Button disabled={loading}>{loading ? "..." : locale === "ar" ? "دخول" : "Se connecter"}</Button>
      {error ? <p className="text-sm text-[color:var(--burgundy)]">{error}</p> : null}
    </form>
  );
}
