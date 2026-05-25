import { redirect } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";

type AdminIndexProps = {
  params: Promise<{ locale: string }>;
};

export default async function AdminIndexPage({ params }: AdminIndexProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  redirect(`/${locale}/admin/dashboard`);
}
