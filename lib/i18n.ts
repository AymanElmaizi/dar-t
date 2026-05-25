export const locales = ["fr", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export function isLocale(value: string | undefined): value is Locale {
  return value === "fr" || value === "ar";
}

export function direction(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export const dictionaries = {
  fr: {
    nav: {
      home: "Accueil",
      collections: "Rechmat",
      order: "Commande sur mesure",
      about: "À propos",
      contact: "Contact",
      admin: "Admin"
    },
    home: {
      eyebrow: "Broderie marocaine faite main",
      title: "Dar Tarz",
      subtitle:
        "Rechmat Rabati et broderie marocaine pensées pour des caftans, takchitat et jellabat modernes.",
      discover: "Découvrir les rechmat",
      whatsapp: "Commander via WhatsApp",
      featured: "Rechmat sélectionnées",
      categories: "Atelier par style",
      craftTitle: "Le fil garde la main visible.",
      craft:
        "Chaque motif est préparé avec mesure: dessin, rythme, couleur, tissu. Dar Tarz garde l’esprit marocain sans alourdir la silhouette."
    },
    product: {
      order: "Commander cette rechma",
      whatsapp: "Envoyer sur WhatsApp",
      production: "Délai estimé",
      days: "jours",
      colors: "Couleurs disponibles",
      fabric: "Option tissu",
      comments: "Questions et commentaires",
      related: "Rechmat proches",
      approvedOnly: "Les commentaires apparaissent après validation."
    },
    order: {
      title: "Composer une commande",
      subtitle: "Choisissez une rechma, une couleur, le tissu, puis envoyez la demande.",
      name: "Nom",
      phone: "Téléphone",
      city: "Ville",
      details: "Détails supplémentaires",
      payment: "Paiement",
      proof: "Preuve de paiement",
      submit: "Envoyer la commande",
      direct: "Confirmer par WhatsApp",
      color: "Couleur",
      fabricClient: "Le client fournit le tissu",
      fabricDar: "Dar Tarz fournit le tissu"
    },
    admin: {
      login: "Connexion admin",
      dashboard: "Tableau de bord",
      orders: "Commandes",
      products: "Produits",
      comments: "Commentaires",
      statistics: "Statistiques",
      signOut: "Déconnexion"
    },
    common: {
      new: "Nouveau",
      mostRequested: "Très demandé",
      from: "À partir de",
      readMore: "Voir le détail",
      all: "Tout",
      save: "Enregistrer",
      delete: "Supprimer",
      approve: "Approuver",
      reject: "Refuser",
      reply: "Répondre"
    }
  },
  ar: {
    nav: {
      home: "الرئيسية",
      collections: "الرشمات",
      order: "طلب خاص",
      about: "عن الدار",
      contact: "تواصل",
      admin: "الإدارة"
    },
    home: {
      eyebrow: "طرز مغربي يدوي",
      title: "دار طرز",
      subtitle: "رشمات رباطية ولمسات مغربية للقفطان والتكشيطة والجلابة بروح عصرية.",
      discover: "اكتشفي الرشمات",
      whatsapp: "اطلبي عبر واتساب",
      featured: "رشمات مختارة",
      categories: "الاختيار حسب الستايل",
      craftTitle: "الخيط يبقي أثر اليد واضحا.",
      craft:
        "كل رسمة تحضر بهدوء: التصميم، الإيقاع، اللون والثوب. دار طرز تحافظ على الروح المغربية بخفة وأناقة."
    },
    product: {
      order: "طلب هذه الرشمة",
      whatsapp: "إرسال عبر واتساب",
      production: "مدة الإنجاز",
      days: "يوم",
      colors: "الألوان المتاحة",
      fabric: "اختيار الثوب",
      comments: "أسئلة وتعليقات",
      related: "رشمات قريبة",
      approvedOnly: "تظهر التعليقات بعد موافقة الإدارة."
    },
    order: {
      title: "تجهيز الطلب",
      subtitle: "اختاري الرشمة واللون والثوب ثم أرسلي الطلب.",
      name: "الاسم",
      phone: "الهاتف",
      city: "المدينة",
      details: "تفاصيل إضافية",
      payment: "طريقة الدفع",
      proof: "صورة إثبات الدفع",
      submit: "إرسال الطلب",
      direct: "تأكيد عبر واتساب",
      color: "اللون",
      fabricClient: "الزبونة توفر الثوب",
      fabricDar: "دار طرز توفر الثوب"
    },
    admin: {
      login: "دخول الإدارة",
      dashboard: "لوحة التحكم",
      orders: "الطلبات",
      products: "المنتجات",
      comments: "التعليقات",
      statistics: "الإحصائيات",
      signOut: "تسجيل الخروج"
    },
    common: {
      new: "جديد",
      mostRequested: "الأكثر طلبا",
      from: "ابتداء من",
      readMore: "التفاصيل",
      all: "الكل",
      save: "حفظ",
      delete: "حذف",
      approve: "قبول",
      reject: "رفض",
      reply: "رد"
    }
  }
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

export function localize<T extends { title_fr?: string; title_ar?: string; name_fr?: string; name_ar?: string }>(
  item: T,
  locale: Locale
) {
  if ("title_fr" in item) {
    return locale === "ar" ? item.title_ar : item.title_fr;
  }
  return locale === "ar" ? item.name_ar : item.name_fr;
}
