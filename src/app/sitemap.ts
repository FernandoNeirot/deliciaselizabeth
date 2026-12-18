import type { MetadataRoute } from "next";
import { SITE_URL as baseUrl } from "@/lib/site";
import { getProductsServer } from "@/lib/products.server";
import { CATEGORIES } from "@/lib/categories";
import { productPath } from "@/lib/productSlug";

export const revalidate = 3600;

// Fecha fija: evita marcar las páginas estáticas como "modificadas" en cada request.
const LAST_MODIFIED = new Date("2026-12-18");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProductsServer();

  return [
    { url: `${baseUrl}/`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/productos`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/presupuesto`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    ...CATEGORIES.map((c) => ({
      url: `${baseUrl}/categoria/${c.id}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((p) => ({
      url: `${baseUrl}${productPath(p)}`,
      lastModified: p.createdAt ? new Date(p.createdAt) : LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
