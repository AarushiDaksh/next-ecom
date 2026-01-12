"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getCart } from "@/lib/cart";
import { getUser, getToken, logout } from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState<any | null>(null);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setCount(getCart().reduce((a, c) => a + c.qty, 0));
    update();
    const t = setInterval(update, 500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    // update user when route changes
    setUser(getUser());
  }, [pathname]);

  const badge = useMemo(
    () =>
      count > 0 ? (
        <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs text-zinc-100">
          {count}
        </span>
      ) : null,
    [count]
  );

  const isLoggedIn = !!getToken();
  const isAdmin = user?.role === "admin";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-white/10 ring-1 ring-white/10" />
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight">NextCommerce</p>
            <p className="text-xs text-zinc-400">Wallet checkout demo</p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/"
            className="rounded-xl px-3 py-2 text-zinc-200 hover:bg-white/5 hover:text-white"
          >
            Shop
          </Link>

          <Link
            href="/cart"
            className="rounded-xl px-3 py-2 text-zinc-200 hover:bg-white/5 hover:text-white"
          >
            Cart {badge}
          </Link>

          {/* Admin visible ONLY if role is admin */}
          {isAdmin ? (
            <Link
              href="/admin"
              className="rounded-xl px-3 py-2 text-zinc-200 hover:bg-white/5 hover:text-white"
            >
              Admin
            </Link>
          ) : null}

          {/* Auth buttons */}
          {!isLoggedIn ? (
            <>
              <Link
                href="/login"
                className="rounded-xl px-3 py-2 text-zinc-200 hover:bg-white/5 hover:text-white"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-xl bg-white px-3 py-2 font-medium text-black hover:bg-zinc-200"
              >
                Sign up
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <div className="hidden sm:block rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-zinc-200">
                {user?.name ? user.name : "Account"}
              </div>
              <button
                className="rounded-xl px-3 py-2 text-zinc-200 hover:bg-white/5 hover:text-white"
                onClick={() => {
                  logout();
                  setUser(null);
                  router.push("/");
                }}
              >
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
