import "server-only";
import { cache } from "react";
import { getFirestore, FieldValue } from "firebase-admin/firestore";
import { initializeAdminApp } from "@/lib/firebase/admin";
import {
  PRODUCTS_COLLECTION,
  REVIEWS_COLLECTION,
  REVIEW_LINKS_COLLECTION,
} from "@/lib/firebase/client";
import type { Review } from "@/types/review";

const db = () => getFirestore(initializeAdminApp());

function toIso(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "toDate" in value) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date(0).toISOString();
}

/** Valoraciones aprobadas (las únicas visibles en el sitio), más nuevas primero. */
export const getApprovedReviews = cache(async (): Promise<Review[]> => {
  try {
    const snap = await db().collection(REVIEWS_COLLECTION).where("approved", "==", true).get();
    return snap.docs
      .map((d): Review => {
        const x = d.data();
        return {
          id: d.id,
          linkId: String(x.linkId ?? ""),
          productId: String(x.productId ?? ""),
          productName: String(x.productName ?? ""),
          clientName: String(x.clientName ?? ""),
          rating: Number(x.rating ?? 0),
          comment: String(x.comment ?? ""),
          createdAt: toIso(x.createdAt),
          approved: true,
        };
      })
      .filter((r) => r.rating >= 1 && r.rating <= 5)
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  } catch (error) {
    console.error("[reviews.server] No se pudieron leer las valoraciones:", error);
    return [];
  }
});

export type PublicDeliveryLink = {
  clientName: string;
  productName: string;
  productImage: string;
  used: boolean;
};

export async function getPublicDeliveryLink(id: string): Promise<PublicDeliveryLink | null> {
  if (!/^[A-Za-z0-9]{10,40}$/.test(id)) return null;
  const snap = await db().collection(REVIEW_LINKS_COLLECTION).doc(id).get();
  if (!snap.exists) return null;
  const x = snap.data()!;

  let productImage = "";
  if (x.productId) {
    const product = await db().collection(PRODUCTS_COLLECTION).doc(String(x.productId)).get();
    productImage = String(product.data()?.image ?? "");
  }

  return {
    clientName: String(x.clientName ?? ""),
    productName: String(x.productName ?? ""),
    productImage,
    used: Boolean(x.used),
  };
}

export type SubmitReviewResult = { ok: true } | { ok: false; error: string };

export async function saveReview(
  linkId: string,
  rating: number,
  comment: string,
): Promise<SubmitReviewResult> {
  if (!/^[A-Za-z0-9]{10,40}$/.test(linkId)) {
    return { ok: false, error: "El enlace de valoración no es válido." };
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { ok: false, error: "Elegí una calificación de 1 a 5." };
  }
  const cleanComment = comment.replace(/\s+/g, " ").trim().slice(0, 600);

  const firestore = db();
  const linkRef = firestore.collection(REVIEW_LINKS_COLLECTION).doc(linkId);
  const reviewRef = firestore.collection(REVIEWS_COLLECTION).doc();

  try {
    return await firestore.runTransaction(async (tx): Promise<SubmitReviewResult> => {
      const link = await tx.get(linkRef);
      if (!link.exists) return { ok: false, error: "El enlace no es válido o ha expirado." };
      const data = link.data()!;
      if (data.used) return { ok: false, error: "Ya valoraste esta entrega. ¡Gracias por tu opinión!" };

      tx.set(reviewRef, {
        linkId,
        productId: String(data.productId ?? ""),
        productName: String(data.productName ?? ""),
        clientName: String(data.clientName ?? ""),
        rating,
        comment: cleanComment,
        approved: false,
        createdAt: FieldValue.serverTimestamp(),
      });
      tx.update(linkRef, { used: true, usedAt: FieldValue.serverTimestamp() });
      return { ok: true };
    });
  } catch (error) {
    console.error("[reviews.server] Error guardando valoración:", error);
    return { ok: false, error: "No pudimos guardar tu valoración. Probá de nuevo en un rato." };
  }
}
