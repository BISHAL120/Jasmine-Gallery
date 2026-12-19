"use client";
import Link from "next/link";
import type { ProductDTO } from "@/lib/types";
import { formatTk } from "@/lib/types";
import { useCart } from "./CartProvider";
import ProductImage from "./ProductImage";

/** Apario-style card: rounded image, % OFF badge, circular bag button. */
export default function ProductCard({ product }: { product: ProductDTO }) {
  const { add, wishlist, toggleWishlist } = useCart();
  const off = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;
  const wished = wishlist.includes(product.slug);
  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-card bg-peach">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          <ProductImage imageDriveIds={product.imageDriveIds} fallbackImage={product.fallbackImage}
            alt={product.name} className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-105" />
        </Link>
        {off > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-cocoa px-3 py-1 text-xs font-semibold text-cream">
            {off}% OFF
          </span>
        )}
        <button onClick={() => toggleWishlist(product.slug)} aria-label="Toggle wishlist"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow">
          {wished ? "♥" : "♡"}
        </button>
        <button
          onClick={() => add({ slug: product.slug, name: product.name, price: product.price, size: product.sizes[0], color: product.colors[0], fallbackImage: product.fallbackImage, imageDriveIds: product.imageDriveIds })}
          aria-label={`Add ${product.name} to cart`}
          className="absolute -bottom-1 right-3 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-full bg-cocoa text-xl text-cream shadow-lg transition hover:bg-tan">
          🛍
        </button>
      </div>
      <div className="pt-8">
        <Link href={`/product/${product.slug}`} className="font-semibold text-cocoa hover:text-tan">{product.name}</Link>
        <p className="mt-1 text-cocoa">
          <span className="font-bold">{formatTk(product.price)}</span>{" "}
          {product.compareAtPrice && <s className="text-sm text-cocoa/50">{formatTk(product.compareAtPrice)}</s>}
        </p>
        <div className="mt-2 flex gap-1.5" aria-label="Colours">
          {product.colors.map((c) => (
            <span key={c} title={c} className="h-4 w-4 rounded-full border border-cocoa/20 bg-peach" />
          ))}
        </div>
      </div>
    </div>
  );
}
