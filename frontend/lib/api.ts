const BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;

async function safeJson(res: Response) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return { message: text };
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { cache: "no-store" });
  const data = await safeJson(res);
  if (!res.ok) throw new Error(data?.message || "Request failed");
  return data as T;
}

export async function apiPost<T>(
  path: string,
  body: unknown,
  headers?: Record<string, string>
): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(headers || {}) },
    body: JSON.stringify(body)
  });

  const data = await safeJson(res);
  if (!res.ok) throw new Error(data?.message || "Request failed");
  return data as T;
}

export async function apiGetWithHeaders<T>(path: string, headers: Record<string, string>): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { headers, cache: "no-store" });
  const data = await safeJson(res);
  if (!res.ok) throw new Error(data?.message || "Request failed");
  return data as T;
}
