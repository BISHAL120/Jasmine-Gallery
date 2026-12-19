"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { formatTk, deliveryCharge } from "@/lib/types";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", address: "", area: "dhaka" as "dhaka" | "outside" });
  const [error, setError] = useState("");
  const [placing, setPlacing] = useState(false);
  const [confirmed, setConfirmed] = useState<{ orderNumber: string; total: number } | null>(null);

  const delivery = items.length ? deliveryCharge(subtotal, form.area) : 0;
  const total = subtotal + delivery;

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.name.trim().length < 3) return setError("Please enter your full name.");
    if (!/^01[3-9]\d{8}$/.test(form.phone.replace(/[\s-]/g, ""))) return setError("Please enter a valid Bangladeshi mobile number (01XXXXXXXXX).");
    if (form.address.trim().length < 10) return setError("Please enter your full delivery address.");
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.name, phone: form.phone, address: form.address, area: form.area,
          items: items.map((i) => ({ slug: i.slug, size: i.size, color: i.color, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order could not be placed.");
      setConfirmed({ orderNumber: data.order.orderNumber, total: data.order.total });
      clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order could not be placed.");
    } finally {
      setPlacing(false);
    }
  }

  if (confirmed) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="rounded-[28px] bg-peach p-12">
          <p className="text-6xl">✓</p>
          <h1 className="mt-4 text-4xl font-bold uppercase text-cocoa">Order Confirmed</h1>
          <p className="mt-3 text-cocoa/70">Order number: <strong className="text-cocoa">{confirmed.orderNumber}</strong></p>
          <p className="text-cocoa/70">Total to pay on delivery: <strong className="text-cocoa">{formatTk(confirmed.total)}</strong></p>
          <p className="mt-3 text-cocoa/60">We will call you to confirm before dispatch.</p>
          <Link href="/shop" className="mt-8 inline-block rounded-full bg-cocoa px-8 py-3.5 font-semibold text-cream hover:bg-tan">Continue Shopping</Link>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-4xl font-bold uppercase text-tan">Checkout</h1>
        <p className="mt-4 text-cocoa/60">Your cart is empty.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-cocoa px-8 py-3.5 font-semibold text-cream">Go to Shop</Link>
      </section>
    );
  }

  const inputCls = "w-full rounded-2xl border border-tan/40 bg-white px-5 py-3.5 text-base outline-none focus:border-tan";
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-5">
      <form onSubmit={placeOrder} className="lg:col-span-3">
        <h1 className="text-4xl font-bold uppercase text-tan">Checkout</h1>
        <div className="mt-8 space-y-5">
          <div><label className="mb-1.5 block font-semibold text-cocoa">Full Name</label>
            <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></div>
          <div><label className="mb-1.5 block font-semibold text-cocoa">Mobile Number</label>
            <input className={inputCls} inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01XXXXXXXXX" /></div>
          <div><label className="mb-1.5 block font-semibold text-cocoa">Delivery Address</label>
            <textarea className={inputCls} rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="House, road, area, district" /></div>
          <div><label className="mb-1.5 block font-semibold text-cocoa">Delivery Area</label>
            <select className={inputCls} value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value as "dhaka" | "outside" })}>
              <option value="dhaka">Inside Dhaka (Tk 60 · free over Tk 2,000)</option>
              <option value="outside">Outside Dhaka (Tk 120)</option>
            </select></div>
          <div className="rounded-card bg-peach p-5">
            <p className="font-semibold text-cocoa">Payment: Cash on Delivery</p>
            <p className="text-sm text-cocoa/60">Pay in cash / bKash when your parcel arrives.</p>
          </div>
          {error && <p className="rounded-2xl bg-red-50 px-5 py-3.5 font-medium text-red-700">{error}</p>}
          <button disabled={placing} className="w-full rounded-full bg-cocoa py-4 font-semibold text-cream hover:bg-tan disabled:opacity-60">
            {placing ? "Placing Order…" : `Place Order — ${formatTk(total)}`}
          </button>
        </div>
      </form>
      <aside className="h-fit rounded-card bg-peach p-7 lg:col-span-2">
        <h2 className="text-xl font-bold uppercase text-cocoa">Order Summary</h2>
        <div className="mt-5 space-y-3">
          {items.map((i) => (
            <p key={`${i.slug}|${i.size}|${i.color}`} className="flex justify-between gap-3 text-cocoa">
              <span>{i.name} <span className="text-cocoa/50">× {i.quantity} ({[i.size, i.color].filter(Boolean).join(", ")})</span></span>
              <span className="font-semibold">{formatTk(i.price * i.quantity)}</span>
            </p>
          ))}
        </div>
        <div className="mt-5 border-t border-cocoa/10 pt-4 text-cocoa">
          <p className="flex justify-between"><span>Subtotal</span><span>{formatTk(subtotal)}</span></p>
          <p className="flex justify-between"><span>Delivery</span><span>{delivery === 0 ? "Free" : formatTk(delivery)}</span></p>
          <p className="mt-2 flex justify-between text-lg font-bold"><span>Total</span><span>{formatTk(total)}</span></p>
        </div>
      </aside>
    </section>
  );
}
