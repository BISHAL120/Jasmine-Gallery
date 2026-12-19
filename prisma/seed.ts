import { PrismaClient } from "@prisma/client";
import { seedCategories, seedProducts } from "../lib/seed-data";

const prisma = new PrismaClient();

async function main() {
  const categoryIds = new Map<string, string>();
  for (const c of seedCategories) {
    const row = await prisma.category.upsert({
      where: { slug: c.slug }, update: { name: c.name }, create: c,
    });
    categoryIds.set(c.slug, row.id);
  }
  for (const p of seedProducts) {
    const { categoryName, ...rest } = p;
    const data = { ...rest, categoryId: categoryIds.get(p.categorySlug)! };
    await prisma.product.upsert({ where: { slug: p.slug }, update: data, create: data });
  }
  console.log(`Seeded ${seedCategories.length} categories, ${seedProducts.length} sample products.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
