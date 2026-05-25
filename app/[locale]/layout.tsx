import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { GoldenThread } from "@/components/motion/golden-thread";
import { MobileActionBar } from "@/components/storefront/mobile-action-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { direction, isLocale, type Locale } from "@/lib/i18n";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<Record<string, string>>;
};

export async function generateMetadata({ params }: { params: Promise<Record<string, string>> }): Promise<Metadata> {
  const { locale: maybeLocale } = await params;
  const locale = isLocale(maybeLocale) ? maybeLocale : "fr";

  return {
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: "/fr",
        ar: "/ar"
      }
    }
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: maybeLocale } = await params;
  if (!isLocale(maybeLocale)) notFound();

  const locale: Locale = maybeLocale;

  return (
    <div dir={direction(locale)} lang={locale} className="min-h-screen">
      <SiteHeader locale={locale} />
      <GoldenThread />
      <main>{children}</main>
      <SiteFooter locale={locale} />
      <MobileActionBar locale={locale} />
    </div>
  );
}
