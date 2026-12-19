import type { CategoryDTO, ProductDTO } from "./types";

/**
 * SAMPLE catalogue — replace with real products, prices and Drive file IDs.
 * imageDriveIds are placeholders (REPLACE_*) until sir uploads assets to
 * Google Drive and shares them "anyone with the link"; fallbackImage keeps
 * the site rendering in the meantime.
 */
export const seedCategories: CategoryDTO[] = [
  { slug: "women", name: "Women's" },
  { slug: "three-piece", name: "Three Piece" },
  { slug: "men", name: "Men's" },
  { slug: "accessories", name: "Accessories" },
];

const p = (x: Partial<ProductDTO> & Pick<ProductDTO, "slug" | "name" | "price" | "categorySlug">): ProductDTO => ({
  description: "Sample product description — replace with real fabric, fit and care details.",
  compareAtPrice: null,
  categoryName: seedCategories.find((c) => c.slug === x.categorySlug)?.name ?? x.categorySlug,
  sizes: ["S", "M", "L", "XL"],
  colors: ["Maroon"],
  imageDriveIds: [`REPLACE_WITH_DRIVE_FILE_ID_${x.slug}`],
  videoDriveId: null,
  fallbackImage: `/placeholders/${x.categorySlug}.svg`,
  stock: 20,
  featured: false,
  bestSeller: false,
  ...x,
});

export const seedProducts: ProductDTO[] = [
  p({ slug: "maroon-floral-three-piece", name: "Maroon Floral Three-Piece", price: 2450, compareAtPrice: 2950, categorySlug: "three-piece", colors: ["Maroon", "Deep Red"], featured: true, bestSeller: true, description: "Maroon floral three-piece set: kameez with detailed neckline, matching dupatta and salwar. Sample description — replace with real fabric and size chart." }),
  p({ slug: "pastel-printed-kurti", name: "Pastel Printed Kurti", price: 1250, compareAtPrice: 1550, categorySlug: "women", colors: ["Pastel Pink", "Sky"], bestSeller: true }),
  p({ slug: "embroidered-anarkali", name: "Embroidered Anarkali Dress", price: 2850, compareAtPrice: 3400, categorySlug: "women", colors: ["Emerald", "Navy"], bestSeller: true }),
  p({ slug: "cotton-saree-jamdani-style", name: "Cotton Saree — Jamdani Style", price: 1950, categorySlug: "women", sizes: ["Free Size"], colors: ["Off-White", "Red"] }),
  p({ slug: "chikankari-two-piece", name: "Chikankari Two-Piece Set", price: 1750, compareAtPrice: 2100, categorySlug: "three-piece", colors: ["White", "Lemon"], bestSeller: true }),
  p({ slug: "georgette-party-gown", name: "Georgette Party Gown", price: 3250, compareAtPrice: 3900, categorySlug: "women", colors: ["Wine", "Black"] }),
  p({ slug: "block-print-three-piece", name: "Block Print Three-Piece", price: 1650, categorySlug: "three-piece", colors: ["Indigo", "Mustard"] }),
  p({ slug: "mens-premium-panjabi", name: "Men's Premium Panjabi", price: 1850, compareAtPrice: 2250, categorySlug: "men", colors: ["White", "Olive"], bestSeller: true }),
  p({ slug: "mens-casual-shirt", name: "Men's Casual Cotton Shirt", price: 1150, categorySlug: "men", colors: ["Blue", "Grey"] }),
  p({ slug: "mens-polo-tshirt", name: "Men's Polo T-Shirt", price: 850, compareAtPrice: 1050, categorySlug: "men", colors: ["Black", "Maroon"] }),
  p({ slug: "printed-hijab", name: "Printed Chiffon Hijab", price: 450, categorySlug: "accessories", sizes: ["Free Size"], colors: ["Beige", "Dusty Rose"] }),
  p({ slug: "ladies-handbag", name: "Ladies Everyday Handbag", price: 1450, compareAtPrice: 1800, categorySlug: "accessories", sizes: ["Free Size"], colors: ["Tan", "Black"], bestSeller: true }),
];
