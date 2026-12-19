import { NextRequest, NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getProduct } from "@/lib/products";
import { deliveryCharge } from "@/lib/types";

export const dynamic = "force-dynamic";

/**
 * POST /api/orders — totals are computed server-side from catalogue prices
 * (never trusted from the client). Orders require a real database:
 * if Atlas is not configured we return a clear error, never a fake save.
 */
export async function POST(req: NextRequest) {
  let body: any;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const { customerName, phone, address, area, items } = body ?? {};

  if (!customerName || String(customerName).trim().length < 3)
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  if (!/^01[3-9]\d{8}$/.test(String(phone ?? "").replace(/[\s-]/g, "")))
    return NextResponse.json({ error: "Please enter a valid Bangladeshi mobile number." }, { status: 400 });
  if (!address || String(address).trim().length < 10)
    return NextResponse.json({ error: "Please enter your full delivery address." }, { status: 400 });
  if (area !== "dhaka" && area !== "outside")
    return NextResponse.json({ error: "Please choose a delivery area." }, { status: 400 });
  if (!Array.isArray(items) || items.length === 0)
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });

  const orderItems = [];
  let subtotal = 0;
  for (const item of items) {
    const product = await getProduct(String(item.slug ?? ""));
    const quantity = Math.floor(Number(item.quantity));
    if (!product || !quantity || quantity < 1 || quantity > 20)
      return NextResponse.json({ error: "One of the items in your cart is invalid." }, { status: 400 });
    subtotal += product.price * quantity;
    orderItems.push({
      productSlug: product.slug, name: product.name, price: product.price,
      quantity, size: item.size ? String(item.size) : null, color: item.color ? String(item.color) : null,
    });
  }
  const delivery = deliveryCharge(subtotal, area);
  const total = subtotal + delivery;
  const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Online ordering is not connected yet (database not configured). Please order via WhatsApp for now." },
      { status: 503 }
    );
  }
  try {
    const order = await prisma.order.create({
      data: {
        orderNumber, customerName: String(customerName).trim(), phone: String(phone).trim(),
        address: String(address).trim(), area, items: orderItems,
        subtotal, deliveryCharge: delivery, total, paymentMethod: "COD", status: "pending",
      },
    });
    return NextResponse.json({ order: { orderNumber: order.orderNumber, total: order.total, status: order.status } }, { status: 201 });
  } catch (err) {
    console.error("[orders] save failed:", err);
    return NextResponse.json({ error: "Order could not be saved. Please try again or order via WhatsApp." }, { status: 503 });
  }
}
