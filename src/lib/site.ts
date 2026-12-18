const raw =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXT_PUBLIC_BASE_URL ??
  "http://localhost:3000";

/** URL pública del sitio, sin barra final. */
export const SITE_URL = raw.replace(/\/+$/, "");

export const WHATSAPP_NUMBER = "5491169743145";
export const INSTAGRAM_URL = "https://www.instagram.com/delicias_elizabeth/";

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/**
 * Cifras que se muestran en el hero. Editalas acá y asegurate de que sean
 * verificables (no se informan como datos estructurados a Google).
 */
export const SITE_STATS = {
  deliveredOrders: "200+",
  rating: "5⭐",
  yearsOfExperience: "2+",
};
