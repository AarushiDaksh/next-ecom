"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import { addToCart } from "@/lib/cart";
import Link from "next/link";

export default function AddToCartClient({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
        >
          -
        </button>

        <span className="w-12 text-center">{qty}</span>

        <button
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10"
          onClick={() => setQty((q) => q + 1)}
        >
          +
        </button>

        <button
          className="ml-auto rounded-xl bg-white px-4 py-2 font-medium text-black hover:bg-zinc-200"
          onClick={() => {
            addToCart(product, qty);
            setMsg("Added to cart ✅");
            setTimeout(() => setMsg(""), 1200);
          }}
        >
          Add to cart
        </button>

        <Link
          href="/cart"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 hover:bg-white/10"
        >
          Go to cart
        </Link>
      </div>

      {msg ? <p className="mt-3 text-sm text-zinc-200">{msg}</p> : null}
    </div>
  );
}
