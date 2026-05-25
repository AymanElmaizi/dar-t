import { AdminShell } from "@/components/admin/admin-shell";
import { getStats } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase/auth";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { formatMad } from "@/lib/utils";

type StatisticsPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function StatisticsPage({ params }: StatisticsPageProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  await requireAdmin(locale);
  const dict = getDictionary(locale);
  const stats = await getStats();

  return (
    <AdminShell locale={locale} title={dict.admin.statistics}>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Orders by status">
          {Object.entries(stats.ordersByStatus).map(([status, count]) => (
            <Bar key={status} label={status.replace("_", " ")} value={count} max={Math.max(stats.totalOrders, 1)} />
          ))}
        </Panel>
        <Panel title="Revenue by month">
          {stats.revenueByMonth.map(([month, revenue]) => (
            <Bar key={month} label={month} value={revenue} max={Math.max(...stats.revenueByMonth.map(([, value]) => value), 1)} />
          ))}
          <p className="mt-3 text-sm text-[color:var(--muted)]">Estimated: {formatMad(stats.estimatedRevenue, locale)}</p>
        </Panel>
        <Panel title="Top categories">
          {stats.topCategories.map(([category, count]) => (
            <Bar key={category} label={category} value={count} max={Math.max(...stats.topCategories.map(([, value]) => value), 1)} />
          ))}
        </Panel>
        <Panel title="Recent activity">
          {stats.recentActivity.map((activity) => (
            <p key={`${activity.type}-${activity.id}`} className="border-t border-[color:var(--line)] py-3 text-sm">
              {activity.label}
            </p>
          ))}
        </Panel>
      </div>
    </AdminShell>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="moroccan-corners border border-[color:var(--line)] bg-[color:var(--surface)] p-4">
      <h2 className="font-serif-display text-3xl">{title}</h2>
      <div className="mt-4 grid gap-3">{children}</div>
    </section>
  );
}

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  const width = `${Math.max(8, (value / max) * 100)}%`;

  return (
    <div>
      <div className="flex justify-between gap-3 text-sm">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden bg-[color:var(--surface-muted)] moroccan-corners-sm">
        <div className="h-full bg-[color:var(--gold)]" style={{ width }} />
      </div>
    </div>
  );
}
