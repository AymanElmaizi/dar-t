import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Ruler } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Reveal } from "@/components/motion/reveal";
import { OrderForm } from "@/components/storefront/order-form";
import { getProducts } from "@/lib/data";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { formatMad } from "@/lib/utils";

type CustomOrderPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ product?: string }>;
};

export default async function CustomOrderPage({ params, searchParams }: CustomOrderPageProps) {
  const [{ locale: maybeLocale }, query] = await Promise.all([params, searchParams]);
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  const dict = getDictionary(locale);
  const products = await getProducts();
  const selected = products.find((product) => product.slug === query.product) ?? products[0];

  return (
    <section className="container-soft py-10 md:py-16">
      <Reveal className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm uppercase text-[color:var(--gold)]">
            <Ruler size={15} />
            Dar Tarz
          </p>
          <h1 className="font-serif-display text-6xl leading-none md:text-8xl">{dict.order.title}</h1>
        </div>
        <ButtonLink
          href={whatsappUrl(locale === "ar" ? "السلام عليكم، أريد طلب رشمة خاصة." : "Bonjour, je souhaite une commande sur mesure.")}
          target="_blank"
          rel="noreferrer"
          variant="secondary"
        >
          <MessageCircle size={16} />
          WhatsApp
        </ButtonLink>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.7fr_1fr]">
        <Reveal>
          <h2 className="font-serif-display text-4xl leading-none">
            {locale === "ar" ? "اختاري نقطة البداية" : "Choisir une base"}
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {products.slice(0, 4).map((product) => (
              <Link key={product.id} href={`/${locale}/custom-order?product=${product.slug}`} className="group grid gap-2">
                <div className="relative aspect-[3/4] overflow-hidden bg-[color:var(--surface-muted)] moroccan-corners">
                  {product.product_images?.[0] ? (
                    <Image
                      src={product.product_images[0].url}
                      alt={locale === "ar" ? product.title_ar : product.title_fr}
                      fill
                      sizes="(max-width: 768px) 46vw, 22vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                  ) : null}
                </div>
                <div>
                  <p className="font-serif-display text-2xl leading-none">{locale === "ar" ? product.title_ar : product.title_fr}</p>
                  <p className="mt-1 text-xs text-[color:var(--muted)]">{formatMad(product.price_mad, locale)}</p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal>
          {selected ? (
            <div className="moroccan-corners border border-[color:var(--line)] bg-[color:var(--surface)] p-5 md:p-7">
              <p className="text-sm uppercase text-[color:var(--gold)]">
                {locale === "ar" ? "الطلب المختار" : "Base sélectionnée"}
              </p>
              <h2 className="font-serif-display mt-2 text-5xl leading-none">
                {locale === "ar" ? selected.title_ar : selected.title_fr}
              </h2>
              <p className="mb-8 mt-3 leading-7 text-[color:var(--muted)]">{dict.order.subtitle}</p>
              <OrderForm locale={locale} product={selected} />
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
