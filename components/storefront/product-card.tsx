import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { cn, formatMad } from "@/lib/utils";
import type { Product } from "@/types/database";

export function ProductCard({
  product,
  locale,
  priority,
  editorial = false
}: {
  product: Product;
  locale: Locale;
  priority?: boolean;
  editorial?: boolean;
}) {
  const dict = getDictionary(locale);
  const image = product.product_images?.[0];
  const title = locale === "ar" ? product.title_ar : product.title_fr;
  const category = locale === "ar" ? product.categories?.name_ar : product.categories?.name_fr;
  const badge = product.tags.includes("most-requested")
    ? dict.common.mostRequested
    : product.tags.includes("new-rechmat")
      ? dict.common.new
      : null;

  return (
    <Link href={`/${locale}/collections/${product.slug}`} className="group block focus:outline-none">
      <article className="grid gap-3">
        <div
          className={cn(
            "stitched-frame relative overflow-hidden bg-[color:var(--surface-muted)] moroccan-corners",
            editorial ? "aspect-[4/5] md:aspect-[5/6]" : "aspect-[3/4]"
          )}
        >
          {image ? (
            <Image
              src={image.url}
              alt={(locale === "ar" ? image.alt_ar : image.alt_fr) ?? title}
              fill
              sizes="(max-width: 768px) 48vw, 28vw"
              priority={priority}
              className="object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
            />
          ) : null}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,.46))] opacity-80 transition group-hover:opacity-95" />
          {badge ? (
            <span className="moroccan-corners-sm absolute left-3 top-3 bg-[color:var(--surface)]/92 px-3 py-1 text-[11px] uppercase text-[color:var(--text)] backdrop-blur">
              {badge}
            </span>
          ) : null}
          <span className="moroccan-corners-sm absolute right-3 top-3 grid h-9 w-9 place-items-center bg-black/20 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
            <Heart size={15} />
          </span>
          <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
            <span className="text-xs uppercase opacity-80">{category}</span>
            <ArrowUpRight
              size={18}
              className="shrink-0 translate-y-1 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100"
            />
          </span>
        </div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif-display text-[1.65rem] leading-[0.98] md:text-3xl">{title}</h3>
            <p className="mt-1 text-sm text-[color:var(--muted)]">
              {dict.common.from} {formatMad(product.price_mad, locale)}
            </p>
          </div>
          <span className="mt-1 h-px w-8 bg-[color:var(--gold)] opacity-35 transition group-hover:w-12 group-hover:opacity-80" />
        </div>
      </article>
    </Link>
  );
}
