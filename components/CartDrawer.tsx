"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatTk, deliveryCharge } from "@/lib/types";
import ProductImage from "./ProductImage";

export default function CartDrawer() {
  const { items, subtotal, drawerOpen, setDrawerOpen, remove, setQty } = useCart();
  if (!drawerOpen) return null;
  const delivery = items.length ? deliveryCharge(subtotal, "dhaka") : 0;
  return (
    <div className="fixed inset-0 z-50 bg-cocoa/50" onClick={() => setDrawerOpen(false)}>
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()} aria-label="Shopping cart">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold uppercase tracking-wide text-cocoa">Your Cart</h2>
          <button onClick={() => setDrawerOpen(false)} aria-label="Close cart" className="text-3xl leading-none">×</button>
        </div>
        <div className="mt-5 flex-1 overflow-auto">
          {items.length === 0 && <p className="py-10 text-center text-cocoa/60">Your cart is empty.</p>}
          {items.map((i) => (
            <div key={`${i.slug}|${i.size}|${i.color}`} className="mb-4 flex gap-4 rounded-card bg-white p-3">
              <ProductImage imageDriveIds={i.imageDriveIds} fallbackImage={i.fallbackImage} alt={i.name} className="h-20 w-16 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="font-semibold text-cocoa">{i.name}</p>
                <p className="text-sm text-cocoa/60">{[i.size, i.color].filter(Boolean).join(" · ")}</p>
                <div className="mt-2 flex items-center gap-3">
                  <button aria-label="Decrease" className="h-9 w-9 rounded-full bg-peach" onClick={() => setQty(i.slug, i.size, i.color, i.quantity - 1)}>−</button>
                  <span>{i.quantity}</span>
                  <button aria-label="Increase" className="h-9 w-9 rounded-full bg-peach" onClick={() => setQty(i.slug, i.size, i.color, i.quantity + 1)}>+</button>
                  <button className="ml-auto text-sm text-red-700 underline" onClick={() => remove(i.slug, i.size, i.color)}>Remove</button>
                </div>
              </div>
              <p className="font-semibold text-cocoa">{formatTk(i.price * i.quantity)}</p>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="border-t border-peach pt-4 text-cocoa">
            <p className="flex justify-between"><span>Subtotal</span><span>{formatTk(subtotal)}</span></p>
            <p className="flex justify-between"><span>Delivery (Dhaka)</span><span>{delivery === 0 ? "Free" : formatTk(delivery)}</span></p>
            <p className="mt-2 flex justify-between text-lg font-bold"><span>Total</span><span>{formatTk(subtotal + delivery)}</span></p>
            <Link href="/checkout" onClick={() => setDrawerOpen(false)}
              className="mt-4 block rounded-full bg-cocoa py-4 text-center font-semibold text-cream hover:bg-tan">
              Proceed to Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
