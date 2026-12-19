import { getProducts } from "@/lib/products";
import ShopGrid from "@/components/ShopGrid";

export const dynamic = "force-dynamic";
export const metadata = { title: "Shop — Jasmine Gallery" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const products = await getProducts();
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold uppercase text-tan">Shop</h1>
      <p className="mt-2 text-cocoa/60">Cash on Delivery across Bangladesh · Free Dhaka delivery over Tk 2,000</p>
      <div className="mt-8">
        <ShopGrid products={products} initialCategory={category ?? "all"} />
      </div>
    </section>
  );
}
