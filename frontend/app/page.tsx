import { apiGet } from "@/lib/api";
import type { Product } from "@/types/product";
import HomeUI from "./home-ui";

export default async function Home() {
  const products = await apiGet<Product[]>("/products");

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-b from-white/10 to-white/5 p-8">
        <div className="absolute inset-0 opacity-40 mask-[radial-gradient(70%_60%_at_50%_0%,black,transparent)]">
          <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.10),transparent_40%),radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.08),transparent_45%)]" />
        </div>

        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            Live demo storefront
          </p>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Shop smart, checkout via Wallet
          </h1>

          <p className="mt-3 max-w-2xl text-sm text-zinc-300 sm:text-base">
            A minimal e-commerce experience built with Next.js + Express + MongoDB.
            No payment gateway — wallet balance powers orders.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#products"
              className="rounded-2xl bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200"
            >
              Browse products
            </a>
            <a
              href="/admin"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-100 hover:bg-white/10"
            >
              Admin panel
            </a>
          </div>
        </div>
      </section>

      <div id="products">
        {products.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-10">
            <p className="text-lg font-semibold">No products yet</p>
            <p className="mt-2 text-sm text-zinc-400">
              Add products from Admin → Add Product.
            </p>
          </div>
        ) : (
          <HomeUI products={products} />
        )}
      </div>
    </div>
  );
}
