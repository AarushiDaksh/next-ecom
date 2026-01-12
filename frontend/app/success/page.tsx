export default function Success({ searchParams }: { searchParams: { orderId?: string } }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
      <h1 className="text-2xl font-semibold">Order placed ✅</h1>
      <p className="mt-2 text-zinc-300">
        Your order ID: <span className="text-white">{searchParams.orderId || "N/A"}</span>
      </p>
      <p className="mt-4 text-zinc-300">Admin can view orders in Admin panel.</p>
    </div>
  );
}
