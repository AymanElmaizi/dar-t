"use client";

import Link from "next/link";
import { MessageCircle, Sparkles } from "lucide-react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";

export function MobileActionBar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const dict = getDictionary(locale);

  if (pathname.includes("/admin")) return null;

  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-[color:var(--line)] bg-[color:var(--background)]/92 px-3 pt-3 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-[1fr_1.05fr] gap-2">
        <Link
          href={`/${locale}/collections`}
          className="moroccan-corners-sm flex min-h-12 items-center justify-center gap-2 border border-[color:var(--line)] bg-[color:var(--surface)] px-3 text-sm font-medium"
        >
          <Sparkles size={16} className="text-[color:var(--gold)]" />
          {dict.nav.collections}
        </Link>
        <Link
          href={whatsappUrl(
            locale === "ar" ? "السلام عليكم دار طرز، أريد طلب رشمة." : "Bonjour Dar Tarz, je souhaite commander une rechma."
          )}
          target="_blank"
          rel="noreferrer"
          className="moroccan-corners-sm flex min-h-12 items-center justify-center gap-2 bg-[color:var(--text)] px-3 text-sm font-medium text-[color:var(--background)]"
        >
          <MessageCircle size={16} />
          WhatsApp
        </Link>
      </div>
    </div>
  );
}
