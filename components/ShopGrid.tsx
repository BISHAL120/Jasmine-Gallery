"use client";
import { useMemo, useState } from "react";
import type { ProductDTO } from "@/lib/types";
import ProductCard from "./ProductCard";

export default function ShopGrid({ products, initialCategory }: { products: ProductDTO[]; initialCategory: string }) {
  const [category, setCategory] = useState(initialCategory || "all");
  const [sort, setSort] = useState("featured");
  const tabs = [["all", "All"], ["women", "Women"], ["three-piece", "Three Piece"], ["men", "Men"], ["accessories", "Accessories"]] as const;

  const shown = useMemo(() => {
    const filtered = products.filter((p) =>
      category === "all" || p.categorySlug === category || (category === "women" && p.categorySlug === "three-piece"));
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [products, category, sort]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map(([slug, label]) => (
            <button key={slug} onClick={() => setCategory(slug)}
              className={`rounded-full px-5 py-2.5 font-medium ${category === slug ? "bg-cocoa text-cream" : "bg-peach text-cocoa"}`}>{label}</button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-cocoa">
          Sort
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full bg-peach px-4 py-2.5">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>
      <p className="mt-5 text-cocoa/60">{shown.length} products</p>
      <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
        {shown.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
      {shown.length === 0 && <p className="py-16 text-center text-cocoa/60">No products in this category yet.</p>}
    </>
  );
}
