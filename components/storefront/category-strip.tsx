import Link from "next/link";
import type { Category } from "@/types/database";
import type { Locale } from "@/lib/i18n";

export function CategoryStrip({ categories, locale }: { categories: Category[]; locale: Locale }) {
  return (
    <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/${locale}/collections?category=${category.slug}`}
          className="moroccan-corners group min-w-[190px] border border-[color:var(--line)] bg-[color:var(--surface)] p-4 transition hover:-translate-y-0.5 hover:border-[color:var(--gold)] md:min-w-[220px]"
        >
          <span className="block text-xs uppercase text-[color:var(--gold)] opacity-80">Dar Tarz</span>
          <span className="font-serif-display mt-4 block text-3xl leading-none">
            {locale === "ar" ? category.name_ar : category.name_fr}
          </span>
          <p className="mt-2 line-clamp-2 text-sm leading-5 text-[color:var(--muted)]">
            {locale === "ar" ? category.description_ar : category.description_fr}
          </p>
          <span className="mt-5 block h-px w-10 bg-[color:var(--gold)] opacity-35 transition group-hover:w-16 group-hover:opacity-80" />
        </Link>
      ))}
    </div>
  );
}
