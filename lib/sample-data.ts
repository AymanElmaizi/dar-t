import type { Category, Comment, Product } from "@/types/database";

export const sampleCategories: Category[] = [
  {
    id: "cat-caftan",
    slug: "caftan",
    name_fr: "Caftan",
    name_ar: "قفطان",
    description_fr: "Motifs pensés pour les lignes longues et les finitions précieuses.",
    description_ar: "رشمات مخصصة للقفطان بخطوط أنيقة ولمسات ثمينة.",
    sort_order: 1
  },
  {
    id: "cat-takchita",
    slug: "takchita",
    name_fr: "Takchita",
    name_ar: "تكشيطة",
    description_fr: "Broderies qui accompagnent les superpositions avec légèreté.",
    description_ar: "طرز يرافق طبقات التكشيطة بخفة.",
    sort_order: 2
  },
  {
    id: "cat-bridal",
    slug: "bridal",
    name_fr: "Bridal",
    name_ar: "عروس",
    description_fr: "Dessins cérémoniels, lumineux, travaillés pour les grands moments.",
    description_ar: "تصاميم احتفالية مضيئة للمناسبات الكبيرة.",
    sort_order: 3
  },
  {
    id: "cat-modern",
    slug: "modern",
    name_fr: "Modern",
    name_ar: "عصري",
    description_fr: "Motifs épurés pour jellaba, caftan ou pièces contemporaines.",
    description_ar: "رشمات خفيفة للجلابة أو القفطان أو القطع العصرية.",
    sort_order: 4
  },
  {
    id: "cat-luxury",
    slug: "luxury",
    name_fr: "Luxury",
    name_ar: "فاخر",
    description_fr: "Densité, fil doré et présence couture.",
    description_ar: "كثافة ولمعة ذهبية وحضور فاخر.",
    sort_order: 5
  },
  {
    id: "cat-simple",
    slug: "simple",
    name_fr: "Simple",
    name_ar: "بسيط",
    description_fr: "Une main subtile, facile à porter au quotidien.",
    description_ar: "طرز بسيط يصلح للبس اليومي.",
    sort_order: 6
  }
];

const images = {
  bahia:
    "https://upload.wikimedia.org/wikipedia/commons/e/e1/Moroccan_Caftan%2C_Bahia_Palace%2C_Marrakech%2C_Morocco.jpg",
  ntaa: "https://upload.wikimedia.org/wikipedia/commons/7/76/Morocco_Caftan.jpg",
  sale:
    "https://upload.wikimedia.org/wikipedia/commons/2/25/Caftan_de_sal%C3%A9_-Mus%C3%A9e_Oudayas_Rabat_%2C_Maroc.jpg",
  khanjar:
    "https://upload.wikimedia.org/wikipedia/commons/3/3b/Moroccan_Kaftan%2C_National_Museum_of_African_Art_%283%29.jpg",
  rabatMarket:
    "https://upload.wikimedia.org/wikipedia/commons/d/dd/Textiles_on_Display_-_Medina_%28Old_City%29_-_Rabat_-_Morocco.jpg",
  embroidery:
    "https://upload.wikimedia.org/wikipedia/commons/7/77/Embroidery_%28Morocco%29%2C_19th_century_%28CH_18570963%29.jpg"
};

export const sampleProducts: Product[] = [
  {
    id: "prod-nta-fassi",
    category_id: "cat-bridal",
    slug: "nta-fassi-or",
    title_fr: "Ntaâ Fassi Or",
    title_ar: "نطع فاسي ذهبي",
    price_mad: 1850,
    description_fr:
      "Une rechma dense inspirée des caftans de cérémonie, avec un tracé floral doré et une finition très habillée.",
    description_ar: "رشمة كثيفة مستوحاة من قفطان المناسبات بخط نباتي ذهبي ولمسة فاخرة.",
    embroidery_type_fr: "Tarz ntaâ, fil doré",
    embroidery_type_ar: "طرز نطع بخيط ذهبي",
    production_time_days: 18,
    available_colors: ["or", "grenat", "ivoire", "vert bouteille"],
    fabric_options: ["client_fabric", "dar_tarz_fabric"],
    tags: ["bridal", "luxury", "most-requested"],
    featured: true,
    published: true,
    created_at: "2026-01-11T10:00:00Z",
    updated_at: "2026-01-11T10:00:00Z",
    categories: sampleCategories[2],
    product_images: [
      {
        id: "img-nta-1",
        product_id: "prod-nta-fassi",
        url: images.ntaa,
        alt_fr: "Caftan marocain rouge brodé au fil doré",
        alt_ar: "قفطان مغربي أحمر مطرز بخيط ذهبي",
        sort_order: 1
      },
      {
        id: "img-nta-2",
        product_id: "prod-nta-fassi",
        url: images.bahia,
        alt_fr: "Détail de broderie dorée sur caftan marocain",
        alt_ar: "تفصيل طرز ذهبي على قفطان مغربي",
        sort_order: 2
      }
    ]
  },
  {
    id: "prod-sale-heritage",
    category_id: "cat-caftan",
    slug: "sale-heritage",
    title_fr: "Salé Heritage",
    title_ar: "سلا تراث",
    price_mad: 1420,
    description_fr:
      "Un dessin vertical et noble, inspiré des pièces de Salé, idéal pour caftan sobre ou jellaba élégante.",
    description_ar: "رسم عمودي أنيق مستوحى من قطع سلا، مناسب لقفطان هادئ أو جلابة راقية.",
    embroidery_type_fr: "Rechma traditionnelle de Salé",
    embroidery_type_ar: "رشمة تقليدية سلاوية",
    production_time_days: 14,
    available_colors: ["or pâle", "crème", "prune", "noir chaud"],
    fabric_options: ["client_fabric", "dar_tarz_fabric"],
    tags: ["traditional", "caftan"],
    featured: true,
    published: true,
    created_at: "2026-02-04T10:00:00Z",
    updated_at: "2026-02-04T10:00:00Z",
    categories: sampleCategories[0],
    product_images: [
      {
        id: "img-sale-1",
        product_id: "prod-sale-heritage",
        url: images.sale,
        alt_fr: "Caftan traditionnel de Salé exposé au musée des Oudayas",
        alt_ar: "قفطان سلاوي تقليدي في متحف الأوداية",
        sort_order: 1
      }
    ]
  },
  {
    id: "prod-khanjar-lumiere",
    category_id: "cat-luxury",
    slug: "khanjar-lumiere",
    title_fr: "Khanjar Lumière",
    title_ar: "خنجر نور",
    price_mad: 1680,
    description_fr:
      "Un motif khanjar graphique, structuré autour de l’encolure, pour une présence couture sans surcharge.",
    description_ar: "رشمة خنجر هندسية حول العنق بحضور راق دون ثقل.",
    embroidery_type_fr: "Khanjar de Tétouan/Tanger",
    embroidery_type_ar: "خنجر تطوان وطنجة",
    production_time_days: 16,
    available_colors: ["safran", "or mat", "bleu nuit", "argile"],
    fabric_options: ["client_fabric", "dar_tarz_fabric"],
    tags: ["luxury", "traditional"],
    featured: true,
    published: true,
    created_at: "2026-03-01T10:00:00Z",
    updated_at: "2026-03-01T10:00:00Z",
    categories: sampleCategories[4],
    product_images: [
      {
        id: "img-khanjar-1",
        product_id: "prod-khanjar-lumiere",
        url: images.khanjar,
        alt_fr: "Caftan marocain jaune avec broderie khanjar",
        alt_ar: "قفطان مغربي أصفر بتطريز الخنجر",
        sort_order: 1
      }
    ]
  },
  {
    id: "prod-rabati-minimal",
    category_id: "cat-modern",
    slug: "rabati-minimal",
    title_fr: "Rabati Minimal",
    title_ar: "رباطي بسيط",
    price_mad: 890,
    description_fr:
      "Une bordure fine et répétitive, inspirée du rythme Rabati, parfaite pour un caftan moderne et léger.",
    description_ar: "حاشية رقيقة بإيقاع رباطي، مناسبة لقفطان عصري وخفيف.",
    embroidery_type_fr: "Tarz Rabati allégé",
    embroidery_type_ar: "طرز رباطي خفيف",
    production_time_days: 9,
    available_colors: ["ivoire", "miel", "olive", "rose poudré"],
    fabric_options: ["client_fabric", "dar_tarz_fabric"],
    tags: ["modern", "simple", "new-rechmat"],
    featured: false,
    published: true,
    created_at: "2026-03-20T10:00:00Z",
    updated_at: "2026-03-20T10:00:00Z",
    categories: sampleCategories[3],
    product_images: [
      {
        id: "img-rabati-1",
        product_id: "prod-rabati-minimal",
        url: images.embroidery,
        alt_fr: "Panneau de broderie marocaine sur lin",
        alt_ar: "قطعة طرز مغربي على كتان",
        sort_order: 1
      }
    ]
  },
  {
    id: "prod-medina-colors",
    category_id: "cat-takchita",
    slug: "medina-colors",
    title_fr: "Médina Couleurs",
    title_ar: "ألوان المدينة",
    price_mad: 1180,
    description_fr:
      "Une proposition joyeuse mais nette, faite pour coordonner plusieurs tons dans une takchita contemporaine.",
    description_ar: "اقتراح ملون ومتوازن لتنسيق عدة ألوان في تكشيطة عصرية.",
    embroidery_type_fr: "Composition multicolore",
    embroidery_type_ar: "تركيب متعدد الألوان",
    production_time_days: 12,
    available_colors: ["amande", "figue", "pêche", "bleu doux"],
    fabric_options: ["client_fabric", "dar_tarz_fabric"],
    tags: ["takchita", "modern", "new-rechmat"],
    featured: false,
    published: true,
    created_at: "2026-04-02T10:00:00Z",
    updated_at: "2026-04-02T10:00:00Z",
    categories: sampleCategories[1],
    product_images: [
      {
        id: "img-medina-1",
        product_id: "prod-medina-colors",
        url: images.rabatMarket,
        alt_fr: "Textiles colorés dans la médina de Rabat",
        alt_ar: "أثواب ملونة في مدينة الرباط",
        sort_order: 1
      }
    ]
  }
];

export const sampleComments: Comment[] = [
  {
    id: "comment-1",
    product_id: "prod-nta-fassi",
    name: "Meryem",
    body: "Est-ce que ce motif peut être fait en ivoire sur velours noir ?",
    status: "approved",
    admin_reply: "Oui, l’association ivoire/noir est possible et donne un rendu très élégant.",
    created_at: "2026-04-12T12:00:00Z"
  }
];
