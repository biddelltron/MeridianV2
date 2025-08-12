export async function clFetch<T>(path: string, params?: Record<string, string>) {
  const res = await fetch("/api/corelogic", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path, params })
  });
  if (!res.ok) throw new Error((await res.json())?.error || "Request failed");
  return res.json() as Promise<T>;
}