import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { getProducts } from "@/lib/data";
import { isLocale, type Locale } from "@/lib/i18n";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale: maybeLocale } = await params;
  const locale: Locale = isLocale(maybeLocale) ? maybeLocale : "fr";
  const products = await getProducts({ featured: true });
  const image = products[0]?.product_images?.[1]?.url ?? products[0]?.product_images?.[0]?.url;

  return (
    <section className="container-soft grid gap-9 py-12 md:grid-cols-[0.85fr_1.15fr] md:items-center md:py-20">
      <Reveal>
        <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--surface-muted)] moroccan-corners">
          {image ? <Image src={image} alt="Dar Tarz atelier" fill sizes="(max-width: 768px) 100vw, 42vw" className="object-cover" /> : null}
        </div>
      </Reveal>
      <Reveal>
        <p className="text-sm uppercase text-[color:var(--gold)]">Dar Tarz</p>
        <h1 className="font-serif-display mt-3 text-balance text-6xl leading-none md:text-8xl">
          {locale === "ar" ? "دار صغيرة بروح مغربية." : "Une maison calme, un fil précis."}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
          {locale === "ar"
            ? "دار طرز تجمع بين الرشمة المغربية التقليدية وذوق البوتيك العصري. نشتغل على القفطان، التكشيطة والجلابة بتركيز على التوازن: طرز واضح، لون محسوب، ولمسة أنثوية دافئة."
            : "Dar Tarz réunit la rechma marocaine traditionnelle et l’allure d’une boutique contemporaine. Nous travaillons le caftan, la takchita et la jellaba avec une idée simple: un motif juste, une couleur tenue, une main visible."}
        </p>
      </Reveal>
    </section>
  );
}
