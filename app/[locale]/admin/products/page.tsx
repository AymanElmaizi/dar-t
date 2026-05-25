import { AdminShell } from "@/components/admin/admin-shell";
import { ProductsManager } from "@/components/admin/products-manager";
import { getCategories, getProducts } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase/auth";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";

type ProductsPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function ProductsPage({ params }: ProductsPageProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  await requireAdmin(locale);
  const dict = getDictionary(locale);
  const [products, categories] = await Promise.all([
    getProducts({ includeUnpublished: true }),
    getCategories()
  ]);

  return (
    <AdminShell locale={locale} title={dict.admin.products}>
      <ProductsManager products={products} categories={categories} />
    </AdminShell>
  );
}
