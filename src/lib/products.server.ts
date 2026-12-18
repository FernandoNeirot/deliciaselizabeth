import "server-only";
import { cache } from "react";
import { getFirestore } from "firebase-admin/firestore";
import { initializeAdminApp } from "@/lib/firebase/admin";
import { PRODUCTS_COLLECTION } from "@/lib/firebase/client";
import type { Product } from "@/data/products";

function toIso(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (typeof value === "object" && value !== null && "toDate" in value) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

/**
 * Lee el catálogo desde Firestore en el servidor (para que el HTML inicial
 * y el sitemap incluyan los productos). Si falla, devuelve [] y el cliente
 * toma el control con su suscripción en vivo.
 */
export const getProductsServer = cache(async (): Promise<Product[]> => {
  try {
    const snapshot = await getFirestore(initializeAdminApp())
      .collection(PRODUCTS_COLLECTION)
      .get();

    return snapshot.docs
      .map((item): Product => {
        const data = item.data();
        return {
          id: item.id,
          name: String(data.name ?? ""),
          description: String(data.description ?? ""),
          price: String(data.price ?? ""),
          image: String(data.image ?? ""),
          category: String(data.category ?? "Tortas"),
          tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
          useInHero: Boolean(data.useInHero),
          useInAbout: Boolean(data.useInAbout),
          createdAt: toIso(data.createdAt),
        };
      })
      .filter((p) => p.name && p.image)
      .sort((a, b) => Date.parse(b.createdAt ?? "0") - Date.parse(a.createdAt ?? "0"));
  } catch (error) {
    console.error("[products.server] No se pudo leer el catálogo:", error);
    return [];
  }
});
