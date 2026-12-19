import { prisma, isDatabaseConfigured } from "./prisma";
import { seedCategories, seedProducts } from "./seed-data";
import type { CategoryDTO, ProductDTO } from "./types";

/**
 * Product reads: MongoDB Atlas via Prisma when DATABASE_URL is set and
 * reachable; otherwise the sample catalogue, so the site renders for
 * review before Atlas is connected. Orders never use this fallback.
 */
async function fromDb<T>(query: () => Promise<T>): Promise<T | null> {
  if (!isDatabaseConfigured()) return null;
  try {
    return await query();
  } catch (err) {
    console.error("[products] DB unreachable, serving sample catalogue:", err);
    return null;
  }
}

function toDTO(row: any): ProductDTO {
  return {
    slug: row.slug, name: row.name, description: row.description,
    price: row.price, compareAtPrice: row.compareAtPrice ?? null,
    categorySlug: row.categorySlug, categoryName: row.category?.name ?? row.categorySlug,
    sizes: row.sizes, colors: row.colors, imageDriveIds: row.imageDriveIds,
    videoDriveId: row.videoDriveId ?? null,
    fallbackImage: row.fallbackImage ?? `/placeholders/${row.categorySlug}.svg`,
    stock: row.stock, featured: row.featured, bestSeller: row.bestSeller,
  };
}

export async function getProducts(opts: { category?: string; search?: string } = {}): Promise<ProductDTO[]> {
  const rows = await fromDb(() =>
    prisma.product.findMany({
      where: {
        ...(opts.category && opts.category !== "all" ? { categorySlug: opts.category } : {}),
        ...(opts.search ? { name: { contains: opts.search, mode: "insensitive" } } : {}),
      },
      include: { category: true },
      orderBy: { createdAt: "desc" },
    })
  );
  const all = rows && rows.length ? rows.map(toDTO) : seedProducts;
  return all.filter(
    (x) =>
      (!opts.category || opts.category === "all" || x.categorySlug === opts.category ||
        // "women" tab includes three-piece, as in the demo filter tabs
        (opts.category === "women" && x.categorySlug === "three-piece")) &&
      (!opts.search || x.name.toLowerCase().includes(opts.search.toLowerCase()))
  );
}

export async function getProduct(slug: string): Promise<ProductDTO | null> {
  const row = await fromDb(() => prisma.product.findUnique({ where: { slug }, include: { category: true } }));
  if (row) return toDTO(row);
  return seedProducts.find((x) => x.slug === slug) ?? null;
}

export async function getCategories(): Promise<CategoryDTO[]> {
  const rows = await fromDb(() => prisma.category.findMany({ orderBy: { name: "asc" } }));
  return rows && rows.length ? rows.map((c) => ({ slug: c.slug, name: c.name })) : seedCategories;
}
