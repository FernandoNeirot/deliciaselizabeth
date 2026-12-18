export interface Review {
  id: string;
  linkId: string;
  productId: string;
  productName: string;
  clientName: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string; // ISO date
  /** Solo las aprobadas se muestran en el sitio. */
  approved: boolean;
}

export interface DeliveryLink {
  id: string;
  productId: string;
  productName: string;
  clientName: string;
  createdAt: string;
  used: boolean;
}
