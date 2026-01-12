"use client";

import { useEffect, useState } from "react";
import type { Order } from "@/types/orders";
import { formatINR } from "@/lib/money";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const token = process.env.NEXT_PUBLIC_ADMIN_TOKEN!;
        const base = process.env.NEXT_PUBLIC_API_BASE_URL!;
        const res = await fetch(`${base}/admin/orders`, {
          headers: { "x-admin-token": token },
          cache: "no-store"
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.message || "Failed");
        setOrders(data);
      } catch (e: any) {
        setErr(e?.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p className="text-zinc-300">Loading orders...</p>;
  if (err) return <p className="text-red-300">{err}</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">All Orders</h1>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-zinc-300">
          No orders yet.
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => {
            const user =
              typeof o.userId === "string" ? { name: "User", email: "" } : o.userId;

            return (
              <div key={o._id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">Order: {o._id}</p>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs">{o.status}</span>
                </div>

                <p className="mt-2 text-sm text-zinc-300">
                  {(user?.name || "User")} {user?.email ? `• ${user.email}` : ""}
                </p>

                <div className="mt-3 border-t border-white/10 pt-3">
                  <p className="text-sm text-zinc-300 mb-2">Items:</p>
                  <ul className="space-y-1 text-sm">
                    {o.items.map((it, idx) => (
                      <li key={idx} className="flex justify-between text-zinc-200">
                        <span>{it.title} × {it.qty}</span>
                        <span>{formatINR(it.price * it.qty)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>{formatINR(o.totalAmount)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
