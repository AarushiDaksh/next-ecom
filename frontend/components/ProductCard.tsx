import Link from "next/link";
import type { Product } from "@/types/product";
import { formatINR } from "@/lib/money";

export default function ProductCard({ p }: { p: Product }) {
  const img = p.images?.[0] || `https://picsum.photos/seed/${p._id}/900/700`;

  return (
    <Link
      href={`/products/${p._id}`}
      className="group rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-white/10">
        <img
          src={img}
          alt={p.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-zinc-100 backdrop-blur">
          {p.category}
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-tight">{p.title}</p>
          <p className="mt-1 text-xs text-zinc-400 line-clamp-2">
            {p.description || "Premium product with a clean UX demo."}
          </p>

          <div className="mt-3 inline-flex items-center gap-2 text-xs text-zinc-300">
            <span className="rounded-full bg-white/10 px-2 py-0.5">
              Stock: {p.stock}
            </span>
          </div>
        </div>

        <p className="shrink-0 text-sm font-semibold">{formatINR(p.price)}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-zinc-400">Tap to view</span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-100">
          View →
        </span>
      </div>
    </Link>
  );
}
