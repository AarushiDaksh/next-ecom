import { apiGet } from "@/lib/api";
import type { Product } from "@/types/product";
import AddToCartClient from "./ui";
import { notFound } from "next/navigation";
import { formatINR } from "@/lib/money";

export default async function ProductDetails({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  // 🔑 IMPORTANT: await params
  const { id } = await params;

  // Guard invalid Mongo ObjectId
  if (!id || id.length !== 24) {
    notFound();
  }

  let product: Product;

  try {
    product = await apiGet<Product>(`/products/${id}`);
  } catch {
    notFound();
  }

  const img = product.images?.[0] || `https://picsum.photos/seed/${product._id}/1200/900`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
        <img src={img} alt={product.title} className="h-full w-full object-cover" />
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">{product.title}</h1>
        <p className="text-zinc-300">{product.description}</p>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-zinc-300">Category: {product.category}</p>
          <p className="text-sm text-zinc-300">Stock: {product.stock}</p>
          <p className="mt-2 text-xl font-semibold">{formatINR(product.price)}</p>
        </div>

        <AddToCartClient product={product} />
      </div>
    </div>
  );
}
