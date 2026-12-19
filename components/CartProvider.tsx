"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface CartItem {
  slug: string; name: string; price: number; size?: string; color?: string;
  quantity: number; fallbackImage: string; imageDriveIds: string[];
}
interface CartCtx {
  items: CartItem[]; count: number; subtotal: number; drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  remove: (slug: string, size?: string, color?: string) => void;
  setQty: (slug: string, size: string | undefined, color: string | undefined, qty: number) => void;
  clear: () => void;
  wishlist: string[]; toggleWishlist: (slug: string) => void;
}
const Ctx = createContext<CartCtx | null>(null);
export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
};

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem("jasmine-gallery-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("jasmine-gallery-wishlist") || "[]"));
    } catch {}
  }, []);
  useEffect(() => { localStorage.setItem("jasmine-gallery-cart", JSON.stringify(items)); }, [items]);
  useEffect(() => { localStorage.setItem("jasmine-gallery-wishlist", JSON.stringify(wishlist)); }, [wishlist]);

  const key = (i: { slug: string; size?: string; color?: string }) => `${i.slug}|${i.size}|${i.color}`;
  const add: CartCtx["add"] = (item, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => key(i) === key(item));
      return found
        ? prev.map((i) => (key(i) === key(item) ? { ...i, quantity: i.quantity + qty } : i))
        : [...prev, { ...item, quantity: qty }];
    });
    setDrawerOpen(true);
  };
  const remove: CartCtx["remove"] = (slug, size, color) =>
    setItems((prev) => prev.filter((i) => key(i) !== key({ slug, size, color })));
  const setQty: CartCtx["setQty"] = (slug, size, color, qty) =>
    setItems((prev) =>
      qty <= 0 ? prev.filter((i) => key(i) !== key({ slug, size, color }))
        : prev.map((i) => (key(i) === key({ slug, size, color }) ? { ...i, quantity: qty } : i))
    );

  return (
    <Ctx.Provider value={{
      items, count: items.reduce((s, i) => s + i.quantity, 0),
      subtotal: items.reduce((s, i) => s + i.price * i.quantity, 0),
      drawerOpen, setDrawerOpen, add, remove, setQty, clear: () => setItems([]),
      wishlist, toggleWishlist: (slug) =>
        setWishlist((w) => (w.includes(slug) ? w.filter((x) => x !== slug) : [...w, slug])),
    }}>{children}</Ctx.Provider>
  );
}
