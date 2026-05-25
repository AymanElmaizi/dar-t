import Link from "next/link";
import { Sparkles, SlidersHorizontal, Star } from "lucide-react";
import { ProductCard } from "@/components/storefront/product-card";
import { Reveal } from "@/components/motion/reveal";
import { getCategories, getProducts } from "@/lib/data";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type CollectionsPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; tag?: string }>;
};

export default async function CollectionsPage({ params, searchParams }: CollectionsPageProps) {
  const [{ locale: maybeLocale }, filters] = await Promise.all([params, searchParams]);
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  const dict = getDictionary(locale);
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ category: filters.category, tag: filters.tag })
  ]);

  return (
    <section className="container-soft py-10 md:py-16">
      <Reveal className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm uppercase text-[color:var(--gold)]">
            <SlidersHorizontal size={15} />
            Dar Tarz
          </p>
          <h1 className="font-serif-display text-6xl leading-none md:text-8xl">{dict.nav.collections}</h1>
          <p className="mt-3 text-sm text-[color:var(--muted)]">
            {products.length} {locale === "ar" ? "رشمة" : "rechmat"}
          </p>
        </div>
        <p className="max-w-md text-sm leading-6 text-[color:var(--muted)]">
          {locale === "ar"
            ? "تصفحي الرشمات حسب الستايل، ثم افتحي التفاصيل لاختيار اللون والثوب وطريقة الطلب."
            : "Parcourez les rechmat par style, puis ouvrez une fiche pour choisir couleur, tissu et mode de commande."}
        </p>
      </Reveal>

      <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
        <Link
          href={`/${locale}/collections`}
          className={cn(
            "moroccan-corners-sm min-h-11 whitespace-nowrap border px-4 py-3 text-sm",
            !filters.category && !filters.tag
              ? "border-[color:var(--gold)] bg-[color:var(--surface-muted)]"
              : "border-[color:var(--line)] bg-[color:var(--surface)]"
          )}
        >
          {dict.common.all}
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/${locale}/collections?category=${category.slug}`}
            className={cn(
              "moroccan-corners-sm min-h-11 whitespace-nowrap border px-4 py-3 text-sm",
              filters.category === category.slug
                ? "border-[color:var(--gold)] bg-[color:var(--surface-muted)]"
                : "border-[color:var(--line)] bg-[color:var(--surface)]"
            )}
          >
            {locale === "ar" ? category.name_ar : category.name_fr}
          </Link>
        ))}
      </div>

      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-2">
        <TagPill href={`/${locale}/collections?tag=new-rechmat`} active={filters.tag === "new-rechmat"}>
          <Sparkles size={14} />
          {dict.common.new}
        </TagPill>
        <TagPill href={`/${locale}/collections?tag=most-requested`} active={filters.tag === "most-requested"}>
          <Star size={14} />
          {dict.common.mostRequested}
        </TagPill>
      </div>

      {products.length ? (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-7 md:gap-y-12">
          {products.map((product, index) => (
            <Reveal
              key={product.id}
              className={index % 5 === 0 ? "col-span-2 md:col-span-1" : index % 5 === 3 ? "md:mt-10" : ""}
            >
              <ProductCard product={product} locale={locale} priority={index < 2} editorial={index % 5 === 0} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="moroccan-corners mt-8 border border-[color:var(--line)] bg-[color:var(--surface)] p-8 text-center">
          <p className="font-serif-display text-4xl leading-none">
            {locale === "ar" ? "لا توجد رشمات هنا حاليا" : "Aucune rechma ici pour le moment"}
          </p>
          <p className="mt-3 text-sm text-[color:var(--muted)]">
            {locale === "ar" ? "جربي تصنيفا آخر أو تواصلي معنا لطلب خاص." : "Essayez un autre filtre ou contactez-nous pour une commande sur mesure."}
          </p>
        </div>
      )}
    </section>
  );
}

function TagPill({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "moroccan-corners-sm inline-flex min-h-10 items-center gap-2 whitespace-nowrap border px-4 text-sm",
        active
          ? "border-[color:var(--gold)] bg-[color:var(--surface-muted)]"
          : "border-[color:var(--line)] bg-[color:var(--background)] text-[color:var(--muted)]"
      )}
    >
      {children}
    </Link>
  );
}
