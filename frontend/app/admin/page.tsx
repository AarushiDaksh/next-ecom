import AdminGuard from "@/components/AdminGuard";
import Link from "next/link";

export default function AdminHome() {
  return (
    <AdminGuard>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Admin</h1>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10"
            href="/admin/add-product"
          >
            <p className="font-medium">Add Product</p>
            <p className="text-sm text-zinc-300 mt-1">Create new products</p>
          </Link>

          <Link
            className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10"
            href="/admin/orders"
          >
            <p className="font-medium">View Orders</p>
            <p className="text-sm text-zinc-300 mt-1">See all placed orders</p>
          </Link>
        </div>
      </div>
    </AdminGuard>
  );
}
