import { brand } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import type { FabricOption, PaymentMethod, Product } from "@/types/database";
import { formatMad, normalizePhoneForWhatsapp } from "@/lib/utils";

type OrderMessage = {
  product: Product;
  locale: Locale;
  color?: string;
  fabricOption?: FabricOption;
  name?: string;
  phone?: string;
  city?: string;
  details?: string;
  paymentMethod?: PaymentMethod;
};

const fabricLabels: Record<FabricOption, Record<Locale, string>> = {
  client_fabric: {
    fr: "Le client fournit le tissu",
    ar: "الزبونة توفر الثوب"
  },
  dar_tarz_fabric: {
    fr: "Dar Tarz fournit le tissu",
    ar: "دار طرز توفر الثوب"
  }
};

export function buildWhatsAppMessage({
  product,
  locale,
  color,
  fabricOption,
  name,
  phone,
  city,
  details,
  paymentMethod
}: OrderMessage) {
  const title = locale === "ar" ? product.title_ar : product.title_fr;
  const lines =
    locale === "ar"
      ? [
          "السلام عليكم دار طرز، أريد طلب هذه الرشمة:",
          `الرشمة: ${title}`,
          `الثمن: ${formatMad(product.price_mad, locale)}`,
          color ? `اللون: ${color}` : null,
          fabricOption ? `الثوب: ${fabricLabels[fabricOption][locale]}` : null,
          name ? `الاسم: ${name}` : null,
          phone ? `الهاتف: ${phone}` : null,
          city ? `المدينة: ${city}` : null,
          paymentMethod ? `الدفع: ${paymentMethod}` : null,
          details ? `تفاصيل: ${details}` : null
        ]
      : [
          "Bonjour Dar Tarz, je souhaite commander cette rechma :",
          `Rechma : ${title}`,
          `Prix : ${formatMad(product.price_mad, locale)}`,
          color ? `Couleur : ${color}` : null,
          fabricOption ? `Tissu : ${fabricLabels[fabricOption][locale]}` : null,
          name ? `Nom : ${name}` : null,
          phone ? `Téléphone : ${phone}` : null,
          city ? `Ville : ${city}` : null,
          paymentMethod ? `Paiement : ${paymentMethod}` : null,
          details ? `Détails : ${details}` : null
        ];

  return lines.filter(Boolean).join("\n");
}

export function whatsappUrl(message: string, phone = brand.whatsapp) {
  return `https://wa.me/${normalizePhoneForWhatsapp(phone)}?text=${encodeURIComponent(message)}`;
}
