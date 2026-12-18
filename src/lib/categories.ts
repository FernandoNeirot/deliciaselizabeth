import type { Product } from "@/data/products";

export type CategoryInfo = {
  id: string;
  name: string;
  title: string;
  description: string;
  intro: string;
  keywords: string[];
};

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "tortas",
    name: "Tortas",
    title: "Tortas personalizadas en Wilde, Avellaneda",
    description:
      "Tortas artesanales y personalizadas para cumpleaños, bodas y eventos. Hechas en Wilde, Avellaneda, con envíos a CABA y GBA Sur.",
    intro:
      "Tortas de cumpleaños, temáticas y para celebraciones especiales, hechas a mano en Wilde (Avellaneda). Elegí un diseño o pedí un presupuesto a medida; hacemos envíos a CABA y GBA Sur.",
    keywords: ["tortas personalizadas", "tortas de cumpleaños", "tortas temáticas", "tortas Wilde", "tortas Avellaneda", "tortas CABA", "tortas GBA Sur"],
  },
  {
    id: "desayunos",
    name: "Desayunos",
    title: "Desayunos artesanales en Wilde, Avellaneda",
    description:
      "Desayunos y meriendas artesanales para regalar o compartir. Hechos en Wilde, Avellaneda, con envíos a CABA y GBA Sur.",
    intro:
      "Desayunos completos y armados con cariño para sorprender a alguien especial. Preparados en Wilde (Avellaneda), con envíos a CABA y GBA Sur.",
    keywords: ["desayunos artesanales", "desayunos sorpresa", "desayunos Avellaneda", "desayunos Wilde", "desayunos CABA"],
  },
  {
    id: "tartas",
    name: "Tartas",
    title: "Tartas dulces y saladas en Wilde, Avellaneda",
    description:
      "Tartas dulces y saladas artesanales, ideales para reuniones y eventos. Hechas en Wilde, Avellaneda, con envíos a CABA y GBA Sur.",
    intro:
      "Tartas dulces y saladas elaboradas con ingredientes frescos, ideales para reuniones, festejos y regalos. Hechas en Wilde (Avellaneda) y enviadas a CABA y GBA Sur.",
    keywords: ["tartas artesanales", "tartas dulces", "tartas saladas", "tartas Avellaneda", "tartas Wilde"],
  },
  {
    id: "muffin",
    name: "Muffins",
    title: "Muffins artesanales en Wilde, Avellaneda",
    description:
      "Muffins artesanales para cumpleaños, souvenirs y mesas dulces. Hechos en Wilde, Avellaneda, con envíos a CABA y GBA Sur.",
    intro:
      "Muffins y pequeños bocados dulces para cumpleaños, souvenirs y mesas dulces. Hechos en Wilde (Avellaneda), con envíos a CABA y GBA Sur.",
    keywords: ["muffins artesanales", "muffins para eventos", "mesa dulce", "muffins Avellaneda", "muffins Wilde"],
  },
];

export function normalizeCategoryId(category: string): string {
  const id = category.toLowerCase();
  return id === "cupcakes" ? "muffin" : id;
}

export function getCategory(id: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function productsInCategory(products: Product[], id: string): Product[] {
  return products.filter((p) => normalizeCategoryId(p.category) === id);
}
