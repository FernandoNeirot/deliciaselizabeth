"use client";

import { ArrowLeft, Star } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router";
import { whatsappUrl } from "@/lib/site";
import type { Product } from "@/data/products";
import type { Review } from "@/types/review";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackWhatsAppClick } from "@/lib/analytics";

const ProductDetail = ({
  product,
  related,
  reviews = [],
}: {
  product: Product;
  related: Product[];
  reviews?: Review[];
}) => {
  const message = `¡Hola! 👋 Me interesa el producto: ${product.name}. ¿Podrías darme más información?`;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 md:pt-28 pb-16">
        <div className="container mx-auto px-4">
          <nav aria-label="Migas de pan" className="mb-6 text-sm text-muted-foreground">
            <Link to="/productos" className="inline-flex items-center gap-1 hover:text-primary">
              <ArrowLeft className="w-4 h-4" /> Volver a productos
            </Link>
          </nav>

          <article className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-elevated bg-card">
              <img
                src={product.image}
                alt={`${product.name} - ${product.category} artesanal de Delicias Elizabeth`}
                className="w-full h-full object-cover"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div>
              <span className="text-xs font-medium uppercase tracking-wider text-primary">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-4">
                {product.name}
              </h1>
              {product.price && (
                <p className="text-2xl font-serif font-bold text-foreground mb-4">{product.price}</p>
              )}
              <p className="text-muted-foreground whitespace-pre-line mb-6">{product.description}</p>

              {product.tags && product.tags.length > 0 && (
                <ul className="flex flex-wrap gap-2 mb-8">
                  {product.tags.map((tag) => (
                    <li key={tag} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="whatsapp" size="xl" asChild>
                  <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick("product_page", product.name)}>
                    <WhatsAppIcon className="w-5 h-5" />
                    Pedir por WhatsApp
                  </a>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <Link to="/presupuesto">Pedir presupuesto personalizado</Link>
                </Button>
              </div>
            </div>
          </article>

          {reviews.length > 0 && (
            <section className="mt-16" aria-labelledby="opiniones">
              <h2 id="opiniones" className="text-2xl font-serif font-bold text-foreground mb-6">
                Opiniones de clientas
              </h2>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {reviews.map((r) => (
                  <li key={r.id} className="bg-card border border-border rounded-2xl p-5">
                    <div className="flex gap-1 mb-2" role="img" aria-label={`${r.rating} de 5 estrellas`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className={`w-4 h-4 ${n <= r.rating ? "fill-primary text-primary" : "text-border"}`} />
                      ))}
                    </div>
                    {r.comment && <p className="text-sm text-muted-foreground mb-3">“{r.comment}”</p>}
                    <p className="text-sm font-medium text-foreground">{r.clientName}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {related.length > 0 && (
            <section className="mt-16" aria-labelledby="relacionados">
              <h2 id="relacionados" className="text-2xl font-serif font-bold text-foreground mb-6">
                Otros productos de {product.category}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
