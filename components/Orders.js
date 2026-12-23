"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { sendData } from "@/lib/api";

export default function Orders({ as = "buyer", title }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const load = () => sendData(`/api/orders?as=${as}`, "GET").then(setData).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  async function run(path, method, body) {
    try {
      await sendData(path, method, body);
      toast.success("Done");
      load();
    } catch (e) {
      toast.error(e.message);
    }
  }
  function review(e, id) {
    e.preventDefault();
    run(`/api/orders/${id}/review`, "POST", Object.fromEntries(new FormData(e.currentTarget)));
  }

  if (error) return <p className="wrap py-10">{error}</p>;
  if (!data) return <p className="wrap py-10">Loading...</p>;

  return (
    <div className="wrap py-10">
      <h1 className="mb-4 text-3xl font-bold">{title}</h1>
      <p className="mb-6">Orders: {data.list.length} · Paid: {data.paid} · Total: ৳{data.total.toLocaleString()}</p>
      {data.list.length === 0 && <p>No orders yet.</p>}
      {data.list.map((o) => (
        <div key={o._id} className="mb-3 space-y-2 rounded border bg-white p-4">
          <p className="font-semibold">{o.title} · ৳{o.amount}</p>
          <p className="break-all text-sm opacity-60">#{o._id} · {o.status} · {o.paymentStatus} · {o.shippingAddress}</p>
          {as === "seller" && o.status === "confirmed" && <button className="btn" onClick={() => run(`/api/orders/${o._id}/status`, "PATCH", { status: "shipped" })}>Mark shipped</button>}
          {o.status === "shipped" && <button className="btn" onClick={() => run(`/api/orders/${o._id}/status`, "PATCH", { status: "delivered" })}>Mark delivered</button>}
          {as === "buyer" && o.status === "delivered" && (
            <form onSubmit={(e) => review(e, o._id)} className="flex flex-wrap gap-2">
              <select name="rating" className="rounded border p-2">{[5, 4, 3, 2, 1].map((n) => <option key={n}>{n}</option>)}</select>
              <input name="comment" placeholder="Your review" className="flex-1 rounded border p-2" />
              <button className="rounded bg-brand px-4 text-white">Review</button>
            </form>
          )}
        </div>
      ))}
    </div>
  );
}