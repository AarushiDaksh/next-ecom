"use client";

import { useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { getToken } from "@/lib/auth";

export default function AddProductPage() {
  const [title, setTitle] = useState("");
  const [description, setDesc] = useState("");
  const [price, setPrice] = useState<number>(999);
  const [category, setCategory] = useState("General");
  const [stock, setStock] = useState<number>(10);
  const [image, setImage] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setMsg("");
    setErr("");

    if (!title || !description) {
      setErr("Title and description required.");
      return;
    }

    const token = getToken();
    if (!token) {
      setErr("Admin not logged in.");
      return;
    }

    setLoading(true);
    try {
      const base = process.env.NEXT_PUBLIC_API_BASE_URL!;
      const res = await fetch(`${base}/admin/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          // optional extra protection
          "x-admin-pass": "admin123",
        },
        body: JSON.stringify({
          title,
          description,
          price,
          category,
          stock,
          images: image ? [image] : [],
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to add product");

      setMsg("Product added successfully ✅");
      setTitle("");
      setDesc("");
      setImage("");
      setPrice(999);
      setStock(10);
    } catch (e: any) {
      setErr(e?.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminGuard>
      <div className="max-w-xl space-y-4">
        <h1 className="text-2xl font-semibold">Add Product (Admin)</h1>

        <div className="space-y-2 rounded-2xl border border-white/10 bg-white/5 p-5">
          <input
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2"
            placeholder="Description"
            rows={4}
            value={description}
            onChange={(e) => setDesc(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <input
              type="number"
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2"
              placeholder="Stock"
              value={stock}
              onChange={(e) => setStock(Number(e.target.value))}
            />
            <input
              className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2"
              placeholder="Image URL (optional)"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
          </div>

          {err ? <p className="text-sm text-red-300">{err}</p> : null}
          {msg ? <p className="text-sm text-green-300">{msg}</p> : null}

          <button
            disabled={loading}
            className="w-full rounded-xl bg-white px-4 py-2 font-medium text-black hover:bg-zinc-200 disabled:opacity-60"
            onClick={submit}
          >
            {loading ? "Adding..." : "Add Product"}
          </button>
        </div>
      </div>
    </AdminGuard>
  );
}
