export const API = process.env.NEXT_PUBLIC_API_URL;

export async function getData(path) {
  const res = await fetch(`${API}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Error ${res.status} from ${API}${path}`);
  return res.json();
}

export async function sendData(path, method, body) {
  const auth = await fetch("/api/auth/token");
  if (!auth.ok) throw new Error("Please login first");
  const { token } = await auth.json();
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Error ${res.status} from ${path}`);
  return data;
}