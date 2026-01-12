"use client";

import { CartLine, updateQty } from "@/lib/cart";
import { formatINR } from "@/lib/money";

export default function CartItem({ line, onChange }: { line: CartLine; onChange: () => void }) {
  const img = line.image || `https://picsum.photos/seed/${line.productId}/200/200`;

  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="h-20 w-24 overflow-hidden rounded-xl border border-white/10">
        <img src={img} alt={line.title} className="h-full w-full object-cover" />
      </div>

      <div className="flex flex-1 items-center justify-between gap-4">
        <div>
          <p className="font-medium">{line.title}</p>
          <p className="text-sm text-zinc-300">{formatINR(line.price)} each</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 hover:bg-white/10"
            onClick={() => { updateQty(line.productId, line.qty - 1); onChange(); }}
          >
            -
          </button>

          <span className="w-10 text-center">{line.qty}</span>

          <button
            className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 hover:bg-white/10"
            onClick={() => { updateQty(line.productId, line.qty + 1); onChange(); }}
          >
            +
          </button>

          <button
            className="ml-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1 text-red-200 hover:bg-red-500/20"
            onClick={() => { updateQty(line.productId, 0); onChange(); }}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
