import { AdminShell } from "@/components/admin/admin-shell";
import { requireAdmin } from "@/lib/supabase/auth";
import { getAdminOrders, getStats } from "@/lib/data";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { formatMad } from "@/lib/utils";

type AdminPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function AdminDashboardPage({ params }: AdminPageProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  await requireAdmin(locale);
  const dict = getDictionary(locale);
  const [stats, orders] = await Promise.all([getStats(), getAdminOrders()]);

  return (
    <AdminShell locale={locale} title={dict.admin.dashboard}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Total orders" value={stats.totalOrders} />
        <Metric label="New orders" value={stats.newOrders} />
        <Metric label="Estimated revenue" value={formatMad(stats.estimatedRevenue, locale)} />
        <Metric label="Pending comments" value={stats.pendingComments} />
      </div>
      <div className="mt-6 moroccan-corners border border-[color:var(--line)] bg-[color:var(--surface)] p-4">
        <h2 className="font-serif-display text-3xl">Recent orders</h2>
        <div className="mt-4 grid gap-3">
          {orders.slice(0, 6).map((order) => (
            <div key={order.id} className="flex flex-wrap justify-between gap-3 border-t border-[color:var(--line)] pt-3 text-sm">
              <span>{order.customer_name}</span>
              <span className="text-[color:var(--muted)]">{order.status.replace("_", " ")}</span>
              <span>{formatMad(order.total_mad, locale)}</span>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="moroccan-corners border border-[color:var(--line)] bg-[color:var(--surface)] p-4">
      <p className="text-sm text-[color:var(--muted)]">{label}</p>
      <p className="font-serif-display mt-2 text-4xl leading-none">{value}</p>
    </div>
  );
}
