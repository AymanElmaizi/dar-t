import { AdminShell } from "@/components/admin/admin-shell";
import { CommentsModeration } from "@/components/admin/comments-moderation";
import { getAdminComments } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase/auth";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type CommentsPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function CommentsPage({ params }: CommentsPageProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  await requireAdmin(locale);
  const dict = getDictionary(locale);
  const comments = await getAdminComments();

  return (
    <AdminShell locale={locale} title={dict.admin.comments}>
      <CommentsModeration comments={comments} />
    </AdminShell>
  );
}
