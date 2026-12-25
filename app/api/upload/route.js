import { auth } from "@/lib/auth";

export async function POST(request) {
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return Response.json({ message: "Please login" }, { status: 401 });
  const file = (await request.formData()).get("image");
  if (!file?.type?.startsWith("image/") || file.size > 3_000_000) {
    return Response.json({ message: "Choose an image under 3 MB" }, { status: 400 });
  }
  const body = new FormData();
  body.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, { method: "POST", body });
  const data = await res.json();
  if (!res.ok) return Response.json({ message: "Upload failed" }, { status: 500 });
  return Response.json({ url: data.data.url });
}