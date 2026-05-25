import Image from "next/image";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Reveal } from "@/components/motion/reveal";
import { CategoryStrip } from "@/components/storefront/category-strip";
import { ProductCard } from "@/components/storefront/product-card";
import { getCategories, getProducts } from "@/lib/data";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { brand } from "@/lib/constants";
import { whatsappUrl } from "@/lib/whatsapp";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  const dict = getDictionary(locale);
  const [featuredProducts, categories] = await Promise.all([
    getProducts({ featured: true }),
    getCategories()
  ]);
  const hero = featuredProducts[0]?.product_images?.[0]?.url;

  return (
    <>
      <section className="relative min-h-[calc(100svh-64px)] overflow-hidden">
        {hero ? (
          <Image
            src={hero}
            alt="Moroccan handmade embroidery"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.34),rgba(0,0,0,.18)_42%,rgba(0,0,0,.58))]" />
        <div className="container-soft relative flex min-h-[calc(100svh-64px)] items-end pb-24 pt-24 md:pb-40 lg:pb-44">
          <Reveal className="max-w-3xl text-white">
            <p className="mb-4 inline-flex items-center gap-2 text-xs uppercase md:text-sm">
              <Sparkles size={16} />
              {dict.home.eyebrow}
            </p>
            <h1 className="font-serif-display text-balance text-7xl leading-[0.9] sm:text-8xl md:text-9xl">
              {dict.home.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/86 md:text-lg">{dict.home.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`/${locale}/collections`}>
                {dict.home.discover}
                <ArrowRight size={16} />
              </ButtonLink>
              <ButtonLink
                href={whatsappUrl(
                  locale === "ar"
                    ? "السلام عليكم دار طرز، أريد طلب رشمة مغربية."
                    : "Bonjour Dar Tarz, je souhaite commander une rechma."
                )}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                className="border-white/40 bg-white/14 text-white backdrop-blur hover:border-[color:var(--gold)]"
              >
                <MessageCircle size={16} />
                {dict.home.whatsapp}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 hidden border-t border-white/14 bg-black/22 backdrop-blur-md md:block">
          <div className="container-soft grid grid-cols-3 divide-x divide-white/12 py-3 text-white">
            <HeroNote label={locale === "ar" ? "الأسلوب" : "Style"} value="Rabati / Ntaâ" />
            <HeroNote label={locale === "ar" ? "الصنع" : "Main"} value={locale === "ar" ? "يدوي" : "Fait main"} />
            <HeroNote label={locale === "ar" ? "الطلب" : "Commande"} value={locale === "ar" ? "حسب الثوب" : "Sur mesure"} />
          </div>
        </div>
      </section>

      <section className="container-soft py-14 md:py-24">
        <Reveal className="mb-8 flex items-end justify-between gap-6">
          <div>
            <span className="text-sm uppercase text-[color:var(--gold)]">{brand.city}</span>
            <h2 className="font-serif-display mt-2 text-5xl leading-none md:text-6xl">{dict.home.featured}</h2>
          </div>
          <ButtonLink href={`/${locale}/collections`} variant="ghost" className="hidden md:inline-flex">
            {dict.common.readMore}
            <ArrowRight size={16} />
          </ButtonLink>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7">
          {featuredProducts.map((product, index) => (
            <Reveal key={product.id} className={index === 0 ? "col-span-2 md:col-span-1" : index === 2 ? "md:mt-12" : ""}>
              <ProductCard product={product} locale={locale} priority={index < 2} editorial={index === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[color:var(--surface)]/62 py-14 md:py-20">
        <div className="container-soft">
          <Reveal>
            <h2 className="font-serif-display text-5xl leading-none">{dict.home.categories}</h2>
          </Reveal>
          <Reveal className="mt-7">
            <CategoryStrip categories={categories} locale={locale} />
          </Reveal>
        </div>
      </section>

      <section className="container-soft grid gap-8 py-16 md:grid-cols-[0.9fr_1.1fr] md:items-center md:py-24">
        <Reveal>
          <div className="stitched-frame relative aspect-[4/5] overflow-hidden bg-[color:var(--surface-muted)] moroccan-corners">
            {featuredProducts[1]?.product_images?.[0] ? (
              <Image
                src={featuredProducts[1].product_images[0].url}
                alt="Moroccan embroidery detail"
                fill
                sizes="(max-width: 768px) 100vw, 44vw"
                className="object-cover"
              />
            ) : null}
          </div>
        </Reveal>
        <Reveal>
          <p className="editorial-rule max-w-xs text-sm uppercase text-[color:var(--gold)]">
            <span>Atelier Dar Tarz</span>
          </p>
          <h2 className="font-serif-display mt-3 text-balance text-5xl leading-[0.98] md:text-7xl">
            {dict.home.craftTitle}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[color:var(--muted)]">{dict.home.craft}</p>
        </Reveal>
      </section>
    </>
  );
}

function HeroNote({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-6 first:ps-0 last:pe-0">
      <p className="text-xs uppercase text-white/58">{label}</p>
      <p className="font-serif-display mt-1 text-2xl leading-none">{value}</p>
    </div>
  );
}
