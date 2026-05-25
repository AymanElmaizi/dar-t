import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const staticRoutes = ["", "/collections", "/custom-order", "/about", "/contact"];
  const locales = ["fr", "ar"];

  return [
    ...locales.flatMap((locale) =>
      staticRoutes.map((route) => ({
        url: absoluteUrl(`/${locale}${route}`),
        lastModified: new Date()
      }))
    ),
    ...locales.flatMap((locale) =>
      products.map((product) => ({
        url: absoluteUrl(`/${locale}/collections/${product.slug}`),
        lastModified: new Date(product.updated_at)
      }))
    )
  ];
}
