import Products from "@/views/Products";
import { ProductsProvider } from "@/hooks/useProducts";
import { getProductsServer } from "@/lib/products.server";
import { buildPageMetadata, OG_IMAGES } from "@/lib/seo";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: "Productos",
  description:
    "Catálogo de tortas, muffins y postres artesanales hechos en Wilde, Avellaneda. Envíos a CABA y GBA Sur. Pedí por WhatsApp.",
  path: "/productos",
  image: OG_IMAGES.productos,
  keywords: [
    "tortas artesanales",
    "muffins",
    "postres personalizados",
    "catálogo pastelería",
    "Avellaneda",
    "Wilde",
    "GBA Sur",
    "Delicias Elizabeth",
  ],
});

export default async function ProductsPage() {
  const products = await getProductsServer();
  return (
    <ProductsProvider initialProducts={products}>
      <Products />
    </ProductsProvider>
  );
}
