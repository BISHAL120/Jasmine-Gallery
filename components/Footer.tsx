"use client";
import Link from "next/link";
import { useState } from "react";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Jasmine Gallery";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <footer id="contact" className="mt-20 bg-cocoa text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-2xl font-bold tracking-[0.25em]">{siteName}</p>
          <p className="mt-3 text-cream/70">Everyday elegance for Bangladesh — three-piece, dresses and more, delivered to your door with Cash on Delivery.</p>
          <p className="mt-4 flex gap-3 text-xl"><span aria-label="Facebook">f</span><span aria-label="Instagram">◎</span><span aria-label="TikTok">♪</span></p>
        </div>
        <div>
          <h3 className="font-bold uppercase tracking-widest text-caramel">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-cream/80">
            <li><Link href="/shop?category=women">Women&apos;s</Link></li>
            <li><Link href="/shop?category=three-piece">Three Piece</Link></li>
            <li><Link href="/shop?category=men">Men&apos;s</Link></li>
            <li><Link href="/shop?category=accessories">Accessories</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold uppercase tracking-widest text-caramel">Customer Info</h3>
          <ul className="mt-4 space-y-2.5 text-cream/80">
            <li>Delivery: Dhaka Tk 60 (free over Tk 2,000)</li>
            <li>Outside Dhaka: Tk 120</li>
            <li>Easy returns within 7 days</li>
            <li>Cash on Delivery</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold uppercase tracking-widest text-caramel">Connect With Us</h3>
          <p className="mt-4 text-cream/80">WhatsApp: {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "8801XXXXXXXXX"} (placeholder)</p>
          <form className="mt-4 flex overflow-hidden rounded-full bg-cream p-1"
            onSubmit={(e) => { e.preventDefault(); setMsg(email.includes("@") ? "Thank you for subscribing!" : "Please enter a valid email."); }}>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email"
              className="w-full bg-transparent px-4 text-cocoa outline-none" aria-label="Email for newsletter" />
            <button className="rounded-full bg-tan px-5 py-2.5 font-semibold text-white">Subscribe</button>
          </form>
          {msg && <p className="mt-2 text-sm text-caramel">{msg}</p>}
        </div>
      </div>
      <div className="border-t border-cream/15 py-5 text-center text-sm text-cream/60">
        © {new Date().getFullYear()} {siteName}. All rights reserved. · bKash · Nagad · Cash on Delivery
      </div>
    </footer>
  );
}
