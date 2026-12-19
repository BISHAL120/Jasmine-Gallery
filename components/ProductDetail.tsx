"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ProductDTO } from "@/lib/types";
import { formatTk } from "@/lib/types";
import { useCart } from "./CartProvider";
import ProductImage from "./ProductImage";
import { driveVideoEmbedUrl, isPlaceholderDriveId } from "@/lib/drive";

export default function ProductDetail({ product }: { product: ProductDTO }) {
  const { add, wishlist, toggleWishlist } = useCart();
  const router = useRouter();
  const [size, setSize] = useState(product.sizes[1] ?? product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const item = { slug: product.slug, name: product.name, price: product.price, size, color, fallbackImage: product.fallbackImage, imageDriveIds: product.imageDriveIds };
  const off = product.compareAtPrice ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100) : 0;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2">
      <div>
        <div className="relative overflow-hidden rounded-[28px] bg-peach">
          <ProductImage imageDriveIds={product.imageDriveIds} fallbackImage={product.fallbackImage} alt={product.name} className="aspect-[4/5] w-full object-cover" />
          {off > 0 && <span className="absolute left-4 top-4 rounded-full bg-cocoa px-3 py-1 text-sm font-semibold text-cream">{off}% OFF</span>}
        </div>
        <div className="mt-4 flex gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`overflow-hidden rounded-2xl ${i === 0 ? "ring-2 ring-tan" : "opacity-70"}`}>
              <ProductImage imageDriveIds={product.imageDriveIds} fallbackImage={product.fallbackImage} alt={`${product.name} view ${i + 1}`} className="h-20 w-16 object-cover" />
            </div>
          ))}
        </div>
        {!isPlaceholderDriveId(product.videoDriveId) && (
          <iframe src={driveVideoEmbedUrl(product.videoDriveId!)} title={`${product.name} video`}
            className="mt-6 aspect-video w-full rounded-card" allow="autoplay" />
        )}
      </div>
      <div>
        <p className="uppercase tracking-[0.3em] text-tan">{product.categoryName}</p>
        <h1 className="mt-2 text-4xl font-bold uppercase text-cocoa">{product.name}</h1>
        <p className="mt-3 text-2xl font-bold text-cocoa">{formatTk(product.price)}{" "}
          {product.compareAtPrice && <s className="text-lg font-normal text-cocoa/50">{formatTk(product.compareAtPrice)}</s>}</p>
        <p className="mt-4 leading-relaxed text-cocoa/70">{product.description}</p>
        <p className="mt-6 font-semibold text-cocoa">Colour: {color}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button key={c} onClick={() => setColor(c)} className={`rounded-full px-4 py-2.5 ${color === c ? "bg-cocoa text-cream" : "bg-peach text-cocoa"}`}>{c}</button>
          ))}
        </div>
        <p className="mt-5 font-semibold text-cocoa">Size</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button key={s} onClick={() => setSize(s)} className={`min-h-12 min-w-12 rounded-2xl px-3 font-semibold ${size === s ? "bg-cocoa text-cream" : "bg-peach text-cocoa"}`}>{s}</button>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-4">
          <div className="flex items-center gap-3 rounded-full bg-peach px-3 py-2">
            <button aria-label="Decrease quantity" className="h-9 w-9 rounded-full bg-white" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span className="w-6 text-center font-semibold">{qty}</span>
            <button aria-label="Increase quantity" className="h-9 w-9 rounded-full bg-white" onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <button onClick={() => toggleWishlist(product.slug)} className="rounded-full bg-peach px-5 py-3 font-medium text-cocoa">
            {wishlist.includes(product.slug) ? "♥ Wishlisted" : "♡ Wishlist"}
          </button>
        </div>
        <button onClick={() => add(item, qty)} className="mt-6 w-full rounded-full bg-cocoa py-4 font-semibold text-cream hover:bg-tan">Add to Cart</button>
        <button onClick={() => { add(item, qty); router.push("/checkout"); }} className="mt-3 w-full rounded-full border-2 border-cocoa py-4 font-semibold text-cocoa hover:bg-peach">Buy Now</button>
        <ul className="mt-6 space-y-1.5 text-cocoa/70">
          <li>🚚 Dhaka delivery Tk 60 · Free over Tk 2,000 · Outside Dhaka Tk 120</li>
          <li>💵 Cash on Delivery · bKash · Nagad</li>
          <li>↩ Easy 7-day exchange</li>
        </ul>
      </div>
    </div>
  );
}
