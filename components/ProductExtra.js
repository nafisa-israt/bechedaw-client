"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { API, sendData } from "@/lib/api";

export default function ProductExtra({ id }) {
  const [seller, setSeller] = useState(null);
  useEffect(() => { fetch(`${API}/api/extra/seller/${id}`).then((r) => (r.ok ? r.json() : null)).then(setSeller).catch(() => {}); }, [id]);
  const save = () => sendData(`/api/extra/wishlist/${id}`, "POST").then((r) => toast.success(r.message)).catch((e) => toast.error(e.message));
  return (
    <div className="space-y-2">
      {seller && <p className="text-sm">Seller: <b>{seller.name}</b> · {seller.count ? `★ ${seller.rating.toFixed(1)} (${seller.count})` : "No reviews yet"}</p>}
      <button onClick={save} className="underline">♡ Save for later</button>
    </div>
  );
}