export interface ProductDTO {
  slug: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  categorySlug: string;
  categoryName: string;
  sizes: string[];
  colors: string[];
  imageDriveIds: string[];
  videoDriveId: string | null;
  fallbackImage: string;
  stock: number;
  featured: boolean;
  bestSeller: boolean;
}

export interface CategoryDTO {
  slug: string;
  name: string;
}

export const formatTk = (n: number) => `Tk ${n.toLocaleString("en-IN")}`;

/** Delivery rules, shared by cart UI and server-side order totals. */
export function deliveryCharge(subtotal: number, area: "dhaka" | "outside"): number {
  if (area === "dhaka" && subtotal >= 2000) return 0; // free Dhaka delivery over Tk 2,000
  return area === "dhaka" ? 60 : 120;
}
