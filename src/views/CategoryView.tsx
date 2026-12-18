"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/router";
import { CATEGORIES, type CategoryInfo } from "@/lib/categories";
import type { Product } from "@/data/products";

const CategoryView = ({ category, products }: { category: CategoryInfo; products: Product[] }) => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-24 md:pt-28 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">{category.title}</h1>
          <p className="text-muted-foreground">{category.intro}</p>
        </div>

        <nav aria-label="Categorías" className="flex flex-wrap justify-center gap-2 mb-10">
          <Link to="/productos" className="px-4 py-2 rounded-full border border-border text-sm hover:border-primary hover:text-primary transition-colors">
            Todos
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to={`/categoria/${c.id}`}
              aria-current={c.id === category.id ? "page" : undefined}
              className={`px-4 py-2 rounded-full border text-sm transition-colors ${
                c.id === category.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:border-primary hover:text-primary"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </nav>

        {products.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">Pronto vas a ver acá nuestras creaciones.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Button variant="hero" size="xl" asChild>
            <Link to="/presupuesto">¿No encontrás lo que buscás? Pedí tu presupuesto</Link>
          </Button>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default CategoryView;
