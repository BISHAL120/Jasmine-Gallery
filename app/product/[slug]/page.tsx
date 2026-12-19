import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct, getProducts } from "@/lib/products";
import ProductDetail from "@/components/ProductDetail";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const related = (await getProducts({ category: product.categorySlug }))
    .filter((p) => p.slug !== slug).slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="mb-8 text-sm text-cocoa/60">
        <Link href="/" className="hover:text-tan">Home</Link> /{" "}
        <Link href="/shop" className="hover:text-tan">Shop</Link> / {product.name}
      </p>
      <ProductDetail product={product} />
      {related.length > 0 && (
        <>
          <h2 className="mt-20 text-3xl font-bold uppercase text-tan">You May Also Like</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </>
      )}
    </section>
  );
}
