import Index from "@/views/Index";
import { ProductsProvider } from "@/hooks/useProducts";
import { getApprovedReviews } from "@/lib/reviews.server";
import { getProductsServer } from "@/lib/products.server";
import { buildPageMetadata, OG_IMAGES } from "@/lib/seo";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: "Delicias Elizabeth | Pastelería Artesanal en Wilde, Avellaneda",
  description:
    "Pastelería artesanal hecha con amor en Wilde, Avellaneda. Tortas, muffins y postres personalizados con envíos a CABA y GBA Sur.",
  path: "/",
  image: OG_IMAGES.home,
});

export default async function HomePage() {
  const [products, reviews] = await Promise.all([getProductsServer(), getApprovedReviews()]);
  return (
    <ProductsProvider initialProducts={products}>
      <Index reviews={reviews} />
    </ProductsProvider>
  );
}
