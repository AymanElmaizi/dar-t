import { notFound } from "next/navigation";
import { Clock, MessageCircle, Palette, Shirt } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { CommentForm } from "@/components/storefront/comment-form";
import { OrderForm } from "@/components/storefront/order-form";
import { ProductCard } from "@/components/storefront/product-card";
import { ProductGallery } from "@/components/storefront/product-gallery";
import { Reveal } from "@/components/motion/reveal";
import { getApprovedComments, getProductBySlug, getRelatedProducts } from "@/lib/data";
import { getDictionary, isLocale, type Locale } from "@/lib/i18n";
import { formatMad } from "@/lib/utils";
import { buildWhatsAppMessage, whatsappUrl } from "@/lib/whatsapp";

type ProductPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps) {
  const { locale: maybeLocale, slug } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  const product = await getProductBySlug(slug);

  if (!product) return {};

  return {
    title: locale === "ar" ? product.title_ar : product.title_fr,
    description: locale === "ar" ? product.description_ar : product.description_fr
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale: maybeLocale, slug } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  const dict = getDictionary(locale);
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const [comments, related] = await Promise.all([getApprovedComments(product.id), getRelatedProducts(product)]);
  const title = locale === "ar" ? product.title_ar : product.title_fr;
  const description = locale === "ar" ? product.description_ar : product.description_fr;

  return (
    <article className="container-soft py-8 md:py-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-12">
        <Reveal>
          <ProductGallery product={product} locale={locale} />
        </Reveal>
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <p className="editorial-rule max-w-xs text-sm uppercase text-[color:var(--gold)]">
            <span>{locale === "ar" ? product.categories?.name_ar : product.categories?.name_fr}</span>
          </p>
          <h1 className="font-serif-display mt-2 text-6xl leading-none md:text-8xl">{title}</h1>
          <p className="mt-4 text-2xl font-medium">{formatMad(product.price_mad, locale)}</p>
          <p className="mt-5 max-w-xl leading-8 text-[color:var(--muted)]">{description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {product.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="moroccan-corners-sm border border-[color:var(--line)] bg-[color:var(--surface)] px-3 py-1 text-xs uppercase text-[color:var(--muted)]"
              >
                {tag.replace("-", " ")}
              </span>
            ))}
          </div>

          <div className="mt-7 grid gap-3">
            <InfoRow icon={<Shirt size={17} />} label={locale === "ar" ? product.embroidery_type_ar : product.embroidery_type_fr} />
            <InfoRow
              icon={<Clock size={17} />}
              label={`${dict.product.production}: ${product.production_time_days} ${dict.product.days}`}
            />
            <InfoRow icon={<Palette size={17} />} label={`${dict.product.colors}: ${product.available_colors.join(", ")}`} />
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <ButtonLink href="#order">{dict.product.order}</ButtonLink>
            <ButtonLink
              href={whatsappUrl(buildWhatsAppMessage({ product, locale }))}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
            >
              <MessageCircle size={16} />
              {dict.product.whatsapp}
            </ButtonLink>
          </div>
        </Reveal>
      </div>

      <section
        id="order"
        className="mt-16 grid gap-8 border-t border-[color:var(--line)] pt-12 lg:grid-cols-[0.75fr_1fr]"
      >
        <Reveal>
          <p className="text-sm uppercase text-[color:var(--gold)]">Dar Tarz</p>
          <h2 className="font-serif-display mt-2 text-5xl leading-none">{dict.order.title}</h2>
          <p className="mt-4 leading-7 text-[color:var(--muted)]">{dict.order.subtitle}</p>
        </Reveal>
        <Reveal className="luxury-panel moroccan-corners p-4 md:p-6">
          <OrderForm locale={locale} product={product} />
        </Reveal>
      </section>

      <section className="mt-16 grid gap-8 border-t border-[color:var(--line)] pt-12 lg:grid-cols-[0.75fr_1fr]">
        <Reveal>
          <h2 className="font-serif-display text-5xl leading-none">{dict.product.comments}</h2>
          <p className="mt-3 text-sm text-[color:var(--muted)]">{dict.product.approvedOnly}</p>
        </Reveal>
        <div className="grid gap-6">
          <Reveal>
            <CommentForm productId={product.id} locale={locale} />
          </Reveal>
          <div className="grid gap-3">
            {comments.map((comment) => (
              <Reveal key={comment.id}>
                <div className="moroccan-corners border border-[color:var(--line)] bg-[color:var(--surface)] p-4">
                  <p className="font-medium">{comment.name}</p>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{comment.body}</p>
                  {comment.admin_reply ? (
                    <p className="mt-3 border-t border-[color:var(--line)] pt-3 text-sm text-[color:var(--text)]">
                      {comment.admin_reply}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="mt-16 border-t border-[color:var(--line)] pt-12">
          <Reveal>
            <h2 className="font-serif-display text-5xl leading-none">{dict.product.related}</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7">
            {related.map((item) => (
              <Reveal key={item.id}>
                <ProductCard product={item} locale={locale} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}

function InfoRow({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="moroccan-corners-sm flex items-center gap-3 border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 text-sm">
      <span className="text-[color:var(--gold)]">{icon}</span>
      {label}
    </div>
  );
}
