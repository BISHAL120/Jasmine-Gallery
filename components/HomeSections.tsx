"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ProductDTO } from "@/lib/types";
import { formatTk } from "@/lib/types";
import ProductCard from "./ProductCard";
import ProductImage from "./ProductImage";
import { useCart } from "./CartProvider";
import { useRouter } from "next/navigation";

export function Hero() {
  const slides = [
    { eyebrow: "New Collection", title: "Effortless Style for Every Day", img: "/placeholders/hero.svg" },
    { eyebrow: "Three Piece Edit", title: "Maroon Floral, Made to Be Seen", img: "/placeholders/three-piece.svg" },
    { eyebrow: "Festive Season", title: "Style That Speaks Before You Do", img: "/placeholders/women.svg" },
  ];
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000); return () => clearInterval(t); }, []);
  const s = slides[i];
  return (
    <section className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
      <div className="relative overflow-hidden rounded-[28px] bg-peach">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.img} alt={s.title} className="h-[62vh] min-h-[420px] w-full object-cover" />
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-cocoa/60 via-transparent p-7 sm:p-12">
          <p className="uppercase tracking-[0.3em] text-cream/90">{s.eyebrow}</p>
          <h1 className="mt-2 max-w-2xl text-4xl font-bold uppercase leading-tight text-cream sm:text-6xl">{s.title}</h1>
          <Link href="/shop" className="mt-6 w-fit rounded-full bg-tan px-8 py-3.5 font-semibold text-white hover:bg-cocoa">Shop Now</Link>
        </div>
        <div className="absolute bottom-6 right-6 flex gap-2">
          {slides.map((_, d) => (
            <button key={d} aria-label={`Slide ${d + 1}`} onClick={() => setI(d)}
              className={`h-2.5 rounded-full ${d === i ? "w-8 bg-cream" : "w-2.5 bg-cream/50"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Collections() {
  const ref = useRef<HTMLDivElement>(null);
  const cols = [
    ["women", "Women's", "/placeholders/women.svg"], ["three-piece", "Three Piece", "/placeholders/three-piece.svg"],
    ["men", "Men's", "/placeholders/men.svg"], ["accessories", "Accessories", "/placeholders/accessories.svg"],
    ["women", "New Arrivals", "/placeholders/hero.svg"],
  ] as const;
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-3">
      <div>
        <h2 className="text-3xl font-bold uppercase text-tan sm:text-4xl">Explore Our Collections</h2>
        <p className="mt-4 text-cocoa/70">From everyday three-piece sets to festive dresses — pieces chosen for comfort, colour and confidence.</p>
        <div className="mt-6 flex gap-3">
          <button onClick={() => scroll(-1)} aria-label="Previous collections" className="h-12 w-12 rounded-full bg-cocoa text-cream">‹</button>
          <button onClick={() => scroll(1)} aria-label="Next collections" className="h-12 w-12 rounded-full bg-cocoa text-cream">›</button>
        </div>
      </div>
      <div ref={ref} className="flex snap-x gap-5 overflow-x-auto pb-2 lg:col-span-2">
        {cols.map(([slug, name, img], idx) => (
          <Link key={name + idx} href={`/shop?category=${slug}`} className="w-56 shrink-0 snap-start sm:w-64">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt={name} className="aspect-[3/4] w-full rounded-card object-cover" />
            <p className="mt-3 font-semibold text-cocoa">{name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FeatureStrip() {
  const items = [["🚚", "Free Delivery", "Dhaka orders over Tk 2,000"], ["↩", "Easy Returns", "7-day easy exchange"], ["💵", "Cash on Delivery", "Pay when you receive"], ["🎧", "24x7 Support", "WhatsApp & phone help"]];
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid grid-cols-2 gap-6 rounded-card bg-peach px-6 py-8 lg:grid-cols-4">
        {items.map(([icon, title, sub]) => (
          <div key={title} className="text-center">
            <p className="text-3xl">{icon}</p>
            <p className="mt-2 font-bold uppercase tracking-wide text-cocoa">{title}</p>
            <p className="text-sm text-cocoa/60">{sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PopularPicks({ products }: { products: ProductDTO[] }) {
  const tabs = [["all", "All"], ["women", "Women"], ["men", "Men"], ["accessories", "Accessories"]] as const;
  const [tab, setTab] = useState<string>("all");
  const shown = products.filter((p) =>
    tab === "all" || p.categorySlug === tab || (tab === "women" && p.categorySlug === "three-piece")).slice(0, 8);
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-bold uppercase text-tan sm:text-4xl">Popular Picks</h2>
        <div className="flex gap-2">
          {tabs.map(([slug, label]) => (
            <button key={slug} onClick={() => setTab(slug)}
              className={`rounded-full px-5 py-2.5 font-medium ${tab === slug ? "bg-cocoa text-cream" : "text-cocoa hover:bg-peach"}`}>{label}</button>
          ))}
        </div>
      </div>
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
        {shown.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  );
}

export function FeaturedBuyBox({ product }: { product: ProductDTO }) {
  const { add } = useCart();
  const router = useRouter();
  const [size, setSize] = useState(product.sizes[1] ?? product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const item = { slug: product.slug, name: product.name, price: product.price, size, color, fallbackImage: product.fallbackImage, imageDriveIds: product.imageDriveIds };
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div>
        <div className="overflow-hidden rounded-[28px] bg-peach">
          <ProductImage imageDriveIds={product.imageDriveIds} fallbackImage={product.fallbackImage} alt={product.name} className="aspect-[4/5] w-full object-cover" />
        </div>
        <div className="mt-4 flex gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`overflow-hidden rounded-2xl ${i === 0 ? "ring-2 ring-tan" : "opacity-70"}`}>
              <ProductImage imageDriveIds={product.imageDriveIds} fallbackImage={product.fallbackImage} alt={`${product.name} view ${i + 1}`} className="h-20 w-16 object-cover" />
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="uppercase tracking-[0.3em] text-tan">Featured Product</p>
        <h2 className="mt-2 text-4xl font-bold uppercase text-cocoa">{product.name}</h2>
        <p className="mt-3 text-2xl font-bold text-cocoa">{formatTk(product.price)}{" "}
          {product.compareAtPrice && <s className="text-lg font-normal text-cocoa/50">{formatTk(product.compareAtPrice)}</s>}</p>
        <p className="mt-4 leading-relaxed text-cocoa/70">{product.description}</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-cocoa/70">
          <li>Kameez, dupatta &amp; salwar set</li><li>Cash on Delivery across Bangladesh</li><li>Easy 7-day exchange</li>
        </ul>
        <p className="mt-6 font-semibold text-cocoa">Colour: {color}</p>
        <div className="mt-2 flex gap-2">
          {product.colors.map((c) => (
            <button key={c} onClick={() => setColor(c)} className={`rounded-full px-4 py-2 ${color === c ? "bg-cocoa text-cream" : "bg-peach text-cocoa"}`}>{c}</button>
          ))}
        </div>
        <p className="mt-5 font-semibold text-cocoa">Size</p>
        <div className="mt-2 flex gap-2">
          {product.sizes.map((s) => (
            <button key={s} onClick={() => setSize(s)} className={`h-12 w-12 rounded-2xl font-semibold ${size === s ? "bg-cocoa text-cream" : "bg-peach text-cocoa"}`}>{s}</button>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-4">
          <div className="flex items-center gap-3 rounded-full bg-peach px-3 py-2">
            <button aria-label="Decrease quantity" className="h-9 w-9 rounded-full bg-white" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span className="w-6 text-center font-semibold">{qty}</span>
            <button aria-label="Increase quantity" className="h-9 w-9 rounded-full bg-white" onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <p className="text-sm text-cocoa/60">{product.stock > 0 ? "In stock" : "Out of stock"}</p>
        </div>
        <button onClick={() => add(item, qty)} className="mt-6 w-full rounded-full bg-cocoa py-4 font-semibold text-cream hover:bg-tan">Add to Cart</button>
        <button onClick={() => { add(item, qty); router.push("/checkout"); }} className="mt-3 w-full rounded-full border-2 border-cocoa py-4 font-semibold text-cocoa hover:bg-peach">Buy Now</button>
        <p className="mt-4 text-sm text-cocoa/60">Secure checkout · bKash · Nagad · Cash on Delivery</p>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <div className="rounded-[28px] bg-cocoa p-10 text-cream">
        <h2 className="text-3xl font-bold uppercase">Sign Up and Save</h2>
        <p className="mt-3 text-cream/70">New arrivals and offers, first in your inbox.</p>
        <form className="mt-6 flex overflow-hidden rounded-full bg-cream p-1"
          onSubmit={(e) => { e.preventDefault(); setMsg(email.includes("@") ? "Thank you for subscribing!" : "Please enter a valid email."); }}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" aria-label="Email"
            className="w-full bg-transparent px-5 text-cocoa outline-none" />
          <button className="rounded-full bg-tan px-6 py-3 font-semibold text-white">Subscribe</button>
        </form>
        {msg && <p className="mt-3 text-caramel">{msg}</p>}
      </div>
      <div className="rounded-[28px] bg-peach p-10">
        <h2 className="text-3xl font-bold uppercase text-tan">Delivery &amp; Payment Partners</h2>
        <div className="mt-8 grid grid-cols-3 gap-4 text-center font-bold uppercase tracking-wider text-cocoa/60">
          {["bKash", "Nagad", "Rocket", "Pathao", "Steadfast", "COD"].map((x) => (
            <div key={x} className="rounded-2xl bg-cream py-6">{x}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
