/**
 * Valoraciones — panel de administración (Firestore, SDK cliente).
 * Los clientes envían su valoración mediante Server Actions (ver serverActions/reviews.ts);
 * acá solo opera la administradora autenticada.
 */
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
  type DocumentData,
  type Unsubscribe,
} from "firebase/firestore";
import { getFirestoreDb, REVIEWS_COLLECTION, REVIEW_LINKS_COLLECTION } from "@/lib/firebase/client";
import { SITE_URL } from "@/lib/site";
import type { DeliveryLink, Review } from "@/types/review";

function iso(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "toDate" in value) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date(0).toISOString();
}

const newestFirst = <T extends { createdAt: string }>(items: T[]) =>
  [...items].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

function toReview(id: string, x: DocumentData): Review {
  return {
    id,
    linkId: String(x.linkId ?? ""),
    productId: String(x.productId ?? ""),
    productName: String(x.productName ?? ""),
    clientName: String(x.clientName ?? ""),
    rating: Number(x.rating ?? 0),
    comment: String(x.comment ?? ""),
    createdAt: iso(x.createdAt),
    approved: Boolean(x.approved),
  };
}

function toLink(id: string, x: DocumentData): DeliveryLink {
  return {
    id,
    productId: String(x.productId ?? ""),
    productName: String(x.productName ?? ""),
    clientName: String(x.clientName ?? ""),
    createdAt: iso(x.createdAt),
    used: Boolean(x.used),
  };
}

export async function createDeliveryLink(
  productId: string,
  productName: string,
  clientName: string,
): Promise<DeliveryLink> {
  const data = { productId, productName, clientName, used: false };
  const ref = await addDoc(collection(getFirestoreDb(), REVIEW_LINKS_COLLECTION), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return { id: ref.id, ...data, createdAt: new Date().toISOString() };
}

export function subscribeToDeliveryLinks(
  onData: (links: DeliveryLink[]) => void,
  onError?: (e: Error) => void,
): Unsubscribe {
  return onSnapshot(
    collection(getFirestoreDb(), REVIEW_LINKS_COLLECTION),
    (snap) => onData(newestFirst(snap.docs.map((d) => toLink(d.id, d.data())))),
    (e) => onError?.(e),
  );
}

export function subscribeToReviews(
  onData: (reviews: Review[]) => void,
  onError?: (e: Error) => void,
): Unsubscribe {
  return onSnapshot(
    collection(getFirestoreDb(), REVIEWS_COLLECTION),
    (snap) => onData(newestFirst(snap.docs.map((d) => toReview(d.id, d.data())))),
    (e) => onError?.(e),
  );
}

export async function setReviewApproved(id: string, approved: boolean): Promise<void> {
  await updateDoc(doc(getFirestoreDb(), REVIEWS_COLLECTION, id), { approved });
}

export async function deleteReview(id: string): Promise<void> {
  await deleteDoc(doc(getFirestoreDb(), REVIEWS_COLLECTION, id));
}

export async function deleteDeliveryLink(id: string): Promise<void> {
  await deleteDoc(doc(getFirestoreDb(), REVIEW_LINKS_COLLECTION, id));
}

export function generateReviewUrl(deliveryLinkId: string): string {
  return `${SITE_URL}/valorar/${deliveryLinkId}`;
}
