"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { formatTk, type ProductDTO } from "@/lib/types";
import ProductImage from "./ProductImage";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Jasmine Gallery";

export default function Header() {
  const { count, wishlist, setDrawerOpen } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductDTO[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!searchOpen) return;
    const t = setTimeout(async () => {
      const res = await fetch(`/api/products?search=${encodeURIComponent(query)}`);
      const data = await res.json();
      setResults(data.products ?? []);
    }, 250);
    return () => clearTimeout(t);
  }, [query, searchOpen]);

  return (
    <>
      {/* Announcement marquee (Apario/Coutq) */}
      <div className="overflow-hidden bg-cocoa py-2 text-cream">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-xs uppercase tracking-widest">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i}>Welcome to our store ✦ Free Dhaka delivery on orders over Tk 2,000 ✦ Cash on Delivery available</span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <button className="text-2xl lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">☰</button>
          <Link href="/" className="text-2xl font-bold tracking-[0.25em] text-cocoa">{siteName}</Link>
          <nav className="hidden items-center gap-8 text-cocoa lg:flex">
            <Link href="/" className="hover:text-tan">Home</Link>
            <div className="group relative">
              <Link href="/shop" className="hover:text-tan">Shop ▾</Link>
              <div className="invisible absolute left-0 top-full z-50 w-52 rounded-card bg-white p-3 shadow-xl group-hover:visible">
                {[["women", "Women's"], ["three-piece", "Three Piece"], ["men", "Men's"], ["accessories", "Accessories"]].map(([slug, name]) => (
                  <Link key={slug} href={`/shop?category=${slug}`} className="block rounded-xl px-3 py-2 hover:bg-peach">{name}</Link>
                ))}
              </div>
            </div>
            <Link href="/#about" className="hover:text-tan">About Us</Link>
            <Link href="/#contact" className="hover:text-tan">Contact</Link>
          </nav>
          <div className="flex items-center gap-1 sm:gap-3">
            <button onClick={() => setSearchOpen(true)} aria-label="Search" className="flex h-11 w-11 items-center justify-center rounded-full text-xl hover:bg-peach">⌕</button>
            <Link href="/shop" aria-label="Wishlist" className="relative flex h-11 w-11 items-center justify-center rounded-full text-xl hover:bg-peach">
              ♡{wishlist.length > 0 && <span className="absolute right-0 top-0 rounded-full bg-tan px-1.5 text-[11px] text-white">{wishlist.length}</span>}
            </Link>
            <button onClick={() => setDrawerOpen(true)} aria-label="Cart" className="relative flex h-11 w-11 items-center justify-center rounded-full text-xl hover:bg-peach">
              🛍{count > 0 && <span className="absolute right-0 top-0 rounded-full bg-cocoa px-1.5 text-[11px] text-cream">{count}</span>}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-peach px-6 py-3 lg:hidden">
            {[["/", "Home"], ["/shop", "Shop"], ["/shop?category=women", "Women's"], ["/shop?category=three-piece", "Three Piece"], ["/shop?category=men", "Men's"], ["/shop?category=accessories", "Accessories"], ["/#about", "About Us"], ["/#contact", "Contact"]].map(([href, label]) => (
              <Link key={href + label} href={href} onClick={() => setMenuOpen(false)} className="block py-2.5 text-cocoa">{label}</Link>
            ))}
          </nav>
        )}
      </header>

      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-cocoa/50 p-4" onClick={() => setSearchOpen(false)}>
          <div className="mx-auto mt-16 max-w-xl rounded-card bg-cream p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dresses, three-piece, panjabi…"
                className="w-full rounded-full border border-tan/40 bg-white px-5 py-3 text-base outline-none focus:border-tan" />
              <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="text-2xl">×</button>
            </div>
            <div className="mt-4 max-h-[55vh] overflow-auto">
              {results.map((p) => (
                <Link key={p.slug} href={`/product/${p.slug}`} onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-4 rounded-2xl p-2 hover:bg-peach">
                  <ProductImage imageDriveIds={p.imageDriveIds} fallbackImage={p.fallbackImage} alt={p.name} className="h-14 w-12 rounded-xl object-cover" />
                  <span className="flex-1 font-medium text-cocoa">{p.name}</span>
                  <span className="font-semibold text-cocoa">{formatTk(p.price)}</span>
                </Link>
              ))}
              {results.length === 0 && <p className="py-6 text-center text-cocoa/60">No products found.</p>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
