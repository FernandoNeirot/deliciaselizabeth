"use client";

import { getFirebaseApp } from "@/lib/firebase/client";

type Params = Record<string, string | number | boolean>;

/**
 * Registra un evento en Firebase Analytics (GA4). No hace nada si no hay
 * measurementId o el navegador no lo soporta. Nunca lanza errores.
 */
export async function trackEvent(name: string, params?: Params): Promise<void> {
  try {
    if (typeof window === "undefined" || !process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID) return;
    const { getAnalytics, isSupported, logEvent } = await import("firebase/analytics");
    if (!(await isSupported())) return;
    logEvent(getAnalytics(getFirebaseApp()), name, params);
  } catch {
    /* la medición nunca debe romper la navegación */
  }
}

/** Clic en un botón/enlace de WhatsApp. `source` indica dónde ocurrió. */
export function trackWhatsAppClick(source: string, detail?: string): void {
  void trackEvent("whatsapp_click", { source, ...(detail ? { detail } : {}) });
}
