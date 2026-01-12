"use client";

import { useEffect, useMemo, useState } from "react";
import CartItem from "@/components/CartItem";
import { CartLine, clearCart, getCart } from "@/lib/cart";
import { formatINR } from "@/lib/money";
import { useRouter } from "next/navigation";
import type { Order } from "@/types/orders";
import { getToken, getUser } from "@/lib/auth";

export default function CartPage() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const router = useRouter();

  useEffect(() => setCart(getCart()), []);
  const refresh = () => setCart(getCart());
  const total = useMemo(() => cart.reduce((a, c) => a + c.price * c.qty, 0), [cart]);

  async function placeOrder() {
    setErr("");

    const token = getToken();
    const user = getUser();

    if (!token || !user) {
      router.push("/login");
      return;
    }
    if (cart.length === 0) return setErr("Your cart is empty.");

    setLoading(true);
    try {
      const base = process.env.NEXT_PUBLIC_API_BASE_URL!;
      const res = await fetch(`${base}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.map((c) => ({ productId: c.productId, qty: c.qty })),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to place order");

      const order = data as Order;
      clearCart();
      router.push(`/success?orderId=${order._id}`);
    } catch (e: any) {
      setErr(e?.message || "Failed to place order");
    } finally {
      setLoading(false);
      refresh();
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-semibold">Your Cart</h1>
        {cart.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-zinc-300">
            Cart is empty.
          </div>
        ) : (
          cart.map((line) => <CartItem key={line.productId} line={line} onChange={refresh} />)
        )}
      </div>

      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-5">
        <h2 className="text-lg font-semibold">Checkout (Wallet)</h2>

        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-zinc-300">Total</span>
          <span className="text-lg font-semibold">{formatINR(total)}</span>
        </div>

        {err ? <p className="text-sm text-red-300">{err}</p> : null}

        <button
          disabled={loading}
          className="w-full rounded-xl bg-white px-4 py-2 font-medium text-black hover:bg-zinc-200 disabled:opacity-60"
          onClick={placeOrder}
        >
          {loading ? "Placing..." : "Place Order"}
        </button>

        <p className="text-xs text-zinc-400">
          If wallet is low, top-up via admin endpoint.
        </p>
      </div>
    </div>
  );
}
