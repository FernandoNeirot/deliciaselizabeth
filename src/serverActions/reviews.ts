"use server";

import {
  getPublicDeliveryLink,
  saveReview,
  type PublicDeliveryLink,
  type SubmitReviewResult,
} from "@/lib/reviews.server";

export async function getDeliveryLinkAction(id: string): Promise<PublicDeliveryLink | null> {
  try {
    return await getPublicDeliveryLink(id);
  } catch (error) {
    console.error("[reviews] getDeliveryLinkAction:", error);
    return null;
  }
}

export async function submitReviewAction(
  id: string,
  rating: number,
  comment: string,
): Promise<SubmitReviewResult> {
  return saveReview(id, Number(rating), String(comment ?? ""));
}
