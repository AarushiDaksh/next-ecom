"use client";

import { useEffect, useState } from "react";
import { getUser, getToken } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = getToken();
    const user = getUser();

    if (!token || !user) {
      router.replace("/login");
      return;
    }

    if (user.role !== "admin") {
      router.replace("/");
      return;
    }

    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-zinc-300">
        Checking admin access...
      </div>
    );
  }

  return <>{children}</>;
}
