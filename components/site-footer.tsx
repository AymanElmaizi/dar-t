import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { InstagramMark } from "@/components/icons";
import type { Locale } from "@/lib/i18n";
import { brand } from "@/lib/constants";
import { getDictionary } from "@/lib/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <footer className="border-t border-[color:var(--line)] bg-[color:var(--surface)]/45 px-0 pb-28 pt-12 md:pb-12">
      <div className="container-soft grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href={`/${locale}`} className="font-serif-display text-3xl">
            Dar Tarz
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[color:var(--muted)]">
            {locale === "ar"
              ? "دار صغيرة للطرز المغربي اليدوي، بين الرشمة الرباطية وحس البوتيك العصري."
              : "Une maison de broderie marocaine faite main, entre rechma Rabati et boutique contemporaine."}
          </p>
        </div>
        <div className="grid gap-2 text-sm text-[color:var(--muted)]">
          <Link href={`/${locale}/collections`}>{dict.nav.collections}</Link>
          <Link href={`/${locale}/custom-order`}>{dict.nav.order}</Link>
          <Link href={`/${locale}/contact`}>{dict.nav.contact}</Link>
          <Link href={`/${locale}/admin/login`}>{dict.nav.admin}</Link>
        </div>
        <div className="grid gap-3 text-sm text-[color:var(--muted)]">
          <span className="flex items-center gap-2">
            <MapPin size={16} />
            {brand.city}
          </span>
          <a className="flex items-center gap-2" href={`mailto:${brand.email}`}>
            <Mail size={16} />
            {brand.email}
          </a>
          <a className="flex items-center gap-2" href={brand.instagram}>
            <InstagramMark width={16} height={16} />
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
