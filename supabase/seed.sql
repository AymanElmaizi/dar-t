insert into public.categories (id, slug, name_fr, name_ar, description_fr, description_ar, sort_order)
values
  ('10000000-0000-0000-0000-000000000001', 'caftan', 'Caftan', 'قفطان', 'Motifs pour lignes longues et finitions précieuses.', 'رشمات للقفطان بخطوط أنيقة.', 1),
  ('10000000-0000-0000-0000-000000000002', 'takchita', 'Takchita', 'تكشيطة', 'Broderies pour superpositions légères.', 'طرز يناسب طبقات التكشيطة.', 2),
  ('10000000-0000-0000-0000-000000000003', 'bridal', 'Bridal', 'عروس', 'Dessins cérémoniels et lumineux.', 'تصاميم احتفالية مضيئة.', 3),
  ('10000000-0000-0000-0000-000000000004', 'modern', 'Modern', 'عصري', 'Motifs épurés et contemporains.', 'رشمات عصرية وخفيفة.', 4),
  ('10000000-0000-0000-0000-000000000005', 'luxury', 'Luxury', 'فاخر', 'Fil doré, densité et présence couture.', 'خيط ذهبي وحضور فاخر.', 5),
  ('10000000-0000-0000-0000-000000000006', 'simple', 'Simple', 'بسيط', 'Une main subtile pour le quotidien.', 'طرز بسيط للبس اليومي.', 6)
on conflict (id) do nothing;

insert into public.products (
  id, category_id, slug, title_fr, title_ar, price_mad, description_fr, description_ar,
  embroidery_type_fr, embroidery_type_ar, production_time_days, available_colors, fabric_options,
  tags, featured, published
)
values
  (
    '20000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000003',
    'nta-fassi-or',
    'Ntaâ Fassi Or',
    'نطع فاسي ذهبي',
    1850,
    'Une rechma dense inspirée des caftans de cérémonie, avec un tracé floral doré.',
    'رشمة كثيفة مستوحاة من قفطان المناسبات بخط نباتي ذهبي.',
    'Tarz ntaâ, fil doré',
    'طرز نطع بخيط ذهبي',
    18,
    array['or', 'grenat', 'ivoire', 'vert bouteille'],
    array['client_fabric', 'dar_tarz_fabric']::public.fabric_option[],
    array['bridal', 'luxury', 'most-requested'],
    true,
    true
  ),
  (
    '20000000-0000-0000-0000-000000000002',
    '10000000-0000-0000-0000-000000000001',
    'sale-heritage',
    'Salé Heritage',
    'سلا تراث',
    1420,
    'Un dessin vertical et noble, inspiré des pièces de Salé.',
    'رسم عمودي أنيق مستوحى من قطع سلا.',
    'Rechma traditionnelle de Salé',
    'رشمة تقليدية سلاوية',
    14,
    array['or pâle', 'crème', 'prune', 'noir chaud'],
    array['client_fabric', 'dar_tarz_fabric']::public.fabric_option[],
    array['traditional', 'caftan'],
    true,
    true
  ),
  (
    '20000000-0000-0000-0000-000000000003',
    '10000000-0000-0000-0000-000000000005',
    'khanjar-lumiere',
    'Khanjar Lumière',
    'خنجر نور',
    1680,
    'Un motif khanjar graphique, structuré autour de l’encolure.',
    'رشمة خنجر هندسية حول العنق.',
    'Khanjar de Tétouan/Tanger',
    'خنجر تطوان وطنجة',
    16,
    array['safran', 'or mat', 'bleu nuit', 'argile'],
    array['client_fabric', 'dar_tarz_fabric']::public.fabric_option[],
    array['luxury', 'traditional'],
    true,
    true
  )
on conflict (id) do nothing;

insert into public.product_images (product_id, url, alt_fr, alt_ar, sort_order)
values
  ('20000000-0000-0000-0000-000000000001', 'https://upload.wikimedia.org/wikipedia/commons/7/76/Morocco_Caftan.jpg', 'Caftan marocain rouge brodé au fil doré', 'قفطان مغربي أحمر مطرز بخيط ذهبي', 1),
  ('20000000-0000-0000-0000-000000000001', 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Moroccan_Caftan%2C_Bahia_Palace%2C_Marrakech%2C_Morocco.jpg', 'Détail de broderie dorée sur caftan marocain', 'تفصيل طرز ذهبي على قفطان مغربي', 2),
  ('20000000-0000-0000-0000-000000000002', 'https://upload.wikimedia.org/wikipedia/commons/2/25/Caftan_de_sal%C3%A9_-Mus%C3%A9e_Oudayas_Rabat_%2C_Maroc.jpg', 'Caftan traditionnel de Salé', 'قفطان سلاوي تقليدي', 1),
  ('20000000-0000-0000-0000-000000000003', 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Moroccan_Kaftan%2C_National_Museum_of_African_Art_%283%29.jpg', 'Caftan marocain jaune avec broderie khanjar', 'قفطان مغربي أصفر بتطريز الخنجر', 1);
