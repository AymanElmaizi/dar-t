import { AdminShell } from "@/components/admin/admin-shell";
import { OrderStatusSelect } from "@/components/admin/order-status-select";
import { getAdminOrders } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase/auth";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { formatMad } from "@/lib/utils";

type OrdersPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function OrdersPage({ params }: OrdersPageProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  await requireAdmin(locale);
  const dict = getDictionary(locale);
  const orders = await getAdminOrders();

  return (
    <AdminShell locale={locale} title={dict.admin.orders}>
      <div className="grid gap-4">
        {orders.map((order) => (
          <article key={order.id} className="moroccan-corners border border-[color:var(--line)] bg-[color:var(--surface)] p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-serif-display text-3xl leading-none">{order.customer_name}</h2>
                <p className="mt-1 text-sm text-[color:var(--muted)]">
                  {order.phone} · {order.city}
                </p>
              </div>
              <OrderStatusSelect orderId={order.id} status={order.status} />
            </div>
            <div className="mt-4 grid gap-2 text-sm text-[color:var(--muted)]">
              <p>Payment: {order.payment_method}</p>
              <p>Total: {formatMad(order.total_mad, locale)}</p>
              {order.details ? <p>Details: {order.details}</p> : null}
              {order.payment_proof_url ? <p>Payment proof path: {order.payment_proof_url}</p> : null}
            </div>
            <div className="mt-4 grid gap-2 border-t border-[color:var(--line)] pt-3">
              {order.order_items?.map((item) => (
                <p key={item.id} className="text-sm">
                  {item.product_title} · {item.color} · {item.fabric_option.replace("_", " ")}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
