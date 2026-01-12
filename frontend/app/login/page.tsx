"use client";

import { useState } from "react";
import { apiPost } from "@/lib/api";
import { setAuth } from "@/lib/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit() {
    setErr("");
    setLoading(true);
    try {
      const res = await apiPost<{ token: string; user: any }>("/auth/login", { email, password });
      setAuth(res.token, res.user);
      router.push("/"); // go shop
    } catch (e: any) {
      setErr(e?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-white/5 p-6">
      <h1 className="text-2xl font-semibold">Login</h1>
      <p className="mt-1 text-sm text-zinc-400">Use your email to place orders.</p>

      <div className="mt-5 space-y-3">
        <input
          className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full rounded-xl border border-white/10 bg-zinc-950 px-3 py-2"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {err ? <p className="text-sm text-red-300">{err}</p> : null}

        <button
          onClick={submit}
          disabled={loading}
          className="w-full rounded-xl bg-white px-4 py-2 font-medium text-black hover:bg-zinc-200 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm text-zinc-400">
          New here? <Link className="text-zinc-100 underline" href="/signup">Create account</Link>
        </p>
      </div>
    </div>
  );
}
