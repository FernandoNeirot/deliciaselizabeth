"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/data/products";
import {
  createProduct,
  deleteProduct,
  subscribeToProducts,
  updateProduct,
  type ProductInput,
} from "@/services/productService";

type ProductsState = { products: Product[]; loading: boolean; error: string | null };

const ProductsContext = createContext<ProductsState | null>(null);

/**
 * Una única suscripción a Firestore para todo el árbol, inicializada con los
 * productos renderizados en el servidor (HTML indexable, sin flash de carga).
 */
export function ProductsProvider({
  initialProducts = [],
  children,
}: {
  initialProducts?: Product[];
  children: React.ReactNode;
}) {
  const state = useSubscription(true, initialProducts);
  return <ProductsContext.Provider value={state}>{children}</ProductsContext.Provider>;
}

export function useCustomProducts(enabled = true): ProductsState {
  const shared = useContext(ProductsContext);
  const own = useSubscription(enabled && !shared);
  return shared && enabled ? shared : own;
}

function useSubscription(enabled: boolean, initial: Product[] = []): ProductsState {
  const [products, setProducts] = useState<Product[]>(initial);
  const [loading, setLoading] = useState(enabled && initial.length === 0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setProducts([]);
      setLoading(false);
      setError(null);
      return;
    }

    if (initial.length === 0) setLoading(true);

    const unsubscribe = subscribeToProducts(
      (items) => {
        setProducts(items);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [enabled]);

  return { products, loading, error };
}

export async function addCustomProduct(input: ProductInput): Promise<Product> {
  return createProduct(input);
}

export async function updateCustomProduct(id: string, input: ProductInput): Promise<Product> {
  return updateProduct(id, input);
}

export async function removeCustomProduct(id: string): Promise<void> {
  return deleteProduct(id);
}
