import Link from "next/link";
import { BarChart3, Boxes, LayoutDashboard, MessageSquare, ReceiptText } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { AdminSignOut } from "@/components/admin/admin-sign-out";

export function AdminShell({
  locale,
  children,
  title
}: {
  locale: Locale;
  children: React.ReactNode;
  title: string;
}) {
  const dict = getDictionary(locale);
  const nav = [
    { href: `/${locale}/admin/dashboard`, label: dict.admin.dashboard, icon: <LayoutDashboard size={17} /> },
    { href: `/${locale}/admin/orders`, label: dict.admin.orders, icon: <ReceiptText size={17} /> },
    { href: `/${locale}/admin/products`, label: dict.admin.products, icon: <Boxes size={17} /> },
    { href: `/${locale}/admin/comments`, label: dict.admin.comments, icon: <MessageSquare size={17} /> },
    { href: `/${locale}/admin/statistics`, label: dict.admin.statistics, icon: <BarChart3 size={17} /> }
  ];

  return (
    <section className="container-soft grid gap-6 py-8 md:grid-cols-[230px_1fr] md:py-12">
      <aside className="moroccan-corners border border-[color:var(--line)] bg-[color:var(--surface)] p-3 md:sticky md:top-24 md:self-start">
        <p className="font-serif-display px-3 py-2 text-3xl">Dar Tarz</p>
        <nav className="mt-3 grid gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="moroccan-corners-sm flex min-h-11 items-center gap-2 px-3 text-sm text-[color:var(--muted)] transition hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
            >
              <span className="text-[color:var(--gold)]">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <AdminSignOut label={dict.admin.signOut} />
      </aside>
      <div className="min-w-0">
        <h1 className="font-serif-display text-5xl leading-none md:text-7xl">{title}</h1>
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}
