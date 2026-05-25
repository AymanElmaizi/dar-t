import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getCurrentAdmin } from "@/lib/supabase/auth";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type LoginPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function LoginPage({ params }: LoginPageProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  const dict = getDictionary(locale);
  const admin = await getCurrentAdmin();

  if (admin) redirect(`/${locale}/admin/dashboard`);

  return (
    <section className="container-soft py-12 md:py-20">
      <div className="mx-auto mb-8 max-w-md text-center">
        <p className="text-sm uppercase text-[color:var(--gold)]">Dar Tarz</p>
        <h1 className="font-serif-display mt-2 text-6xl leading-none">{dict.admin.login}</h1>
        {!hasSupabaseEnv() ? (
          <p className="mt-4 text-sm leading-6 text-[color:var(--burgundy)]">
            Add Supabase variables in .env.local to enable admin authentication.
          </p>
        ) : null}
      </div>
      <LoginForm locale={locale} enabled={hasSupabaseEnv()} />
    </section>
  );
}
