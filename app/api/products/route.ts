import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const products = await getProducts({
    category: searchParams.get("category") ?? undefined,
    search: searchParams.get("search") ?? undefined,
  });
  return NextResponse.json({ products });
}
