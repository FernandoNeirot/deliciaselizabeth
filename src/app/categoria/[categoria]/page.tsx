import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryView from "@/views/CategoryView";
import { CATEGORIES, getCategory, productsInCategory } from "@/lib/categories";
import { getProductsServer } from "@/lib/products.server";
import { productPath } from "@/lib/productSlug";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 300;
export const dynamicParams = false;

type PageProps = { params: Promise<{ categoria: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ categoria: c.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const category = getCategory((await params).categoria);
  if (!category) return {};
  return buildPageMetadata({
    title: category.title,
    description: category.description,
    path: `/categoria/${category.id}`,
    keywords: [...category.keywords, "Delicias Elizabeth"],
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const category = getCategory((await params).categoria);
  if (!category) notFound();

  const products = productsInCategory(await getProductsServer(), category.id);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.title,
    description: category.description,
    url: `${SITE_URL}/categoria/${category.id}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.slice(0, 20).map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}${productPath(p)}`,
        name: p.name,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <CategoryView category={category} products={products} />
    </>
  );
}
