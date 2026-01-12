"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import { getUser } from "@/lib/auth";

export default function HomeUI({ products }: { products: Product[] }) {
  const [q, setQ] = useState("");
  const user = getUser();
  const isAdmin = user?.role === "admin";

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return products;
    return products.filter((p) => {
      const hay = `${p.title} ${p.category} ${p.description}`.toLowerCase();
      return hay.includes(s);
    });
  }, [products, q]);

  return (
    <>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight">Featured products</h2>
            {isAdmin && (
              <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-300">
                Admin mode
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-zinc-400">
            Clean UI + wallet checkout (no payment gateway).
          </p>
        </div>

        <div className="w-full sm:w-90">
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="text-zinc-400">⌕</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 outline-none"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
          <p className="text-lg font-semibold">No matches</p>
          <p className="mt-2 text-sm text-zinc-400">
            Try a different keyword (e.g. “iphone”, “electronics”, “shoes”).
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p._id} p={p} />
          ))}
        </div>
      )}
    </>
  );
}
