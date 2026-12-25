"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { sendData } from "@/lib/api";

function Bars({ title, rows }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="rounded-xl border bg-white p-4">
      <h2 className="mb-3 font-bold">{title}</h2>
      {rows.length === 0 && <p className="text-sm">No data yet.</p>}
      {rows.map((r) => (
        <div key={r._id} className="mb-2 text-sm">
          <p className="flex justify-between"><span>{r._id}</span><b>{r.value}</b></p>
          <div className="h-2 rounded bg-brand" style={{ width: `${(r.value / max) * 100}%` }} />
        </div>
      ))}
    </div>
  );
}

export default function Overview({ role }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    sendData(`/api/extra/overview?as=${role}`, "GET").then(setData).catch((e) => setError(e.message));
  }, [role]);
  if (error) return <p className="p-6">{error}</p>;
  if (!data) return <p className="p-6">Loading...</p>;
  const seller = role === "seller";
  const cards = [[seller ? "Orders received" : "Total orders", data.orders], [seller ? "Sales revenue" : "Amount spent", `৳${data.total}`], seller ? ["Pending shipments", data.pending] : ["Wishlist", data.wishlist]];
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">Overview</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map(([name, value]) => <div key={name} className="rounded-xl border bg-white p-4"><p className="text-sm opacity-60">{name}</p><p className="text-2xl font-bold">{value}</p></div>)}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bars title={seller ? "Monthly revenue" : "Monthly spending"} rows={data.monthly} />
        {seller && <Bars title="Listing status" rows={data.statuses} />}
      </div>
      <h2 className="font-bold">Recent orders</h2>
      {data.recent.length === 0 && <p>No orders yet.</p>}
      {data.recent.map((o) => <Link key={o._id} href={`/dashboard/${role}/orders/${o._id}`} className="block rounded border bg-white p-3">{o.title} · ৳{o.amount} · {o.status}</Link>)}
      <h2 className="font-bold">Recent reviews</h2>
      {data.reviews.length === 0 && <p>No reviews yet.</p>}
      {data.reviews.map((r) => <p key={r._id}>{"★".repeat(r.rating)} {r.comment}</p>)}
    </div>
  );
}