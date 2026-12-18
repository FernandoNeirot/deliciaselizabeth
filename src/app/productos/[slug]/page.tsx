import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/views/ProductDetail";
import { getApprovedReviews } from "@/lib/reviews.server";
import { getProductsServer } from "@/lib/products.server";
import { findProductBySlug, parsePrice, productPath, productSlug } from "@/lib/productSlug";
import { buildPageMetadata, SITE_NAME } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const revalidate = 300;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await getProductsServer();
  return products.map((p) => ({ slug: productSlug(p) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProductBySlug(await getProductsServer(), slug);
  if (!product) return buildPageMetadata({ title: "Producto no encontrado", description: "", path: `/productos/${slug}`, noIndex: true });

  const description =
    product.description.slice(0, 155) ||
    `${product.name}: ${product.category.toLowerCase()} artesanal de ${SITE_NAME} en Wilde, Avellaneda. Envíos a CABA y GBA Sur.`;

  return buildPageMetadata({
    title: product.name,
    description,
    path: productPath(product),
    image: product.image,
    keywords: [product.name, product.category, ...(product.tags ?? []), "pastelería artesanal", "Wilde", "Avellaneda", SITE_NAME],
  });
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const products = await getProductsServer();
  const product = findProductBySlug(products, slug);
  if (!product) notFound();

  const reviews = (await getApprovedReviews()).filter((r) => r.productId === product.id);
  const averageRating = reviews.length
    ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
    : undefined;
  const price = parsePrice(product.price);
  const url = `${SITE_URL}${productPath(product)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description || undefined,
      image: [product.image],
      category: product.category,
      brand: { "@type": "Brand", name: SITE_NAME },
      url,
      ...(averageRating && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: averageRating,
          reviewCount: reviews.length,
          bestRating: 5,
          worstRating: 1,
        },
        review: reviews.slice(0, 10).map((r) => ({
          "@type": "Review",
          author: { "@type": "Person", name: r.clientName },
          datePublished: r.createdAt.slice(0, 10),
          reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
          ...(r.comment && { reviewBody: r.comment }),
        })),
      }),
      ...(price && {
        offers: {
          "@type": "Offer",
          url,
          price: String(price),
          priceCurrency: "ARS",
          availability: "https://schema.org/InStock",
          seller: { "@type": "Organization", name: SITE_NAME },
        },
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Productos", item: `${SITE_URL}/productos` },
        { "@type": "ListItem", position: 3, name: product.name, item: url },
      ],
    },
  ];

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProductDetail product={product} related={related} reviews={reviews} />
    </>
  );
}
