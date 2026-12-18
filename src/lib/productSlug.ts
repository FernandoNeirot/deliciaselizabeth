import type { Product } from "@/data/products";

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** Slug estable: nombre legible + 6 primeros caracteres del id. */
export function productSlug(product: Pick<Product, "id" | "name">): string {
  return `${slugify(product.name) || "producto"}-${product.id.slice(0, 6).toLowerCase()}`;
}

export function productPath(product: Pick<Product, "id" | "name">): string {
  return `/productos/${productSlug(product)}`;
}

export function findProductBySlug<T extends Pick<Product, "id" | "name">>(
  products: T[],
  slug: string,
): T | undefined {
  return products.find((p) => productSlug(p) === slug);
}

/** "$1.500" → 1500. Devuelve undefined si no es un precio numérico. */
export function parsePrice(price: string): number | undefined {
  const digits = price.replace(/[^\d,.]/g, "");
  if (!digits) return undefined;
  const normalized = digits.includes(",")
    ? digits.replace(/\./g, "").replace(",", ".")
    : /^\d{1,3}(\.\d{3})+$/.test(digits)
      ? digits.replace(/\./g, "")
      : digits;
  const n = Number(normalized);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}
