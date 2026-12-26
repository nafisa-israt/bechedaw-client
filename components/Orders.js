"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { sendData } from "@/lib/api";

const steps = ["pending", "confirmed", "shipped", "delivered"];

export default function Orders({ as = "buyer", title }) {
  const area = usePathname().split("/")[2];
  const [data, setData] = useState(null);
  const load = useCallback(() => { sendData(`/api/orders?as=${as}`, "GET").then(setData).catch((e) => toast.error(e.message)); }, [as]);
  useEffect(load, [load]);

  async function run(path, method, body) {
    try {
      await sendData(path, method, body);
      toast.success("Done");
      load();
    } catch (e) { toast.error(e.message); }
  }
  function review(e, id) {
    e.preventDefault();
    run(`/api/orders/${id}/review`, "POST", Object.fromEntries(new FormData(e.currentTarget)));
  }
  const hint = (o) => {
    if (o.status === "pending") return "Payment not completed.";
    if (o.status === "confirmed") return as === "seller" ? "Send the item, then mark it shipped." : "Waiting for the seller to ship.";
    if (o.status === "shipped") return "On the way.";
    if (o.status === "delivered") return "Delivered.";
    return "This order was refunded or cancelled.";
  };

  if (!data) return <p className="p-6">Loading...</p>;
  return (
    <div className="p-6 md:p-10">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mb-6 text-sm opacity-70">{data.list.length} orders · Total paid ৳{data.total.toLocaleString()}</p>
      {data.list.length === 0 && <Link href="/listings" className="btn">Explore Listings</Link>}
      <div className="space-y-5">
        {data.list.map((o) => (
          <article key={o._id} className="border border-black/15 bg-white p-5">
            <div className="flex flex-wrap justify-between gap-2">
              <h2 className="text-xl font-bold">{o.title}</h2>
              <b className="text-brick">৳{o.amount.toLocaleString()}</b>
            </div>
            <p className="mt-1 break-all text-xs opacity-60">Order #{o._id} · Payment: {o.paymentStatus} · Status: {o.status}</p>
            {o.buyer && <p className="break-all text-sm">Buyer: {o.buyer.name} · {o.buyer.email} · {o.shippingAddress}</p>}
            <div className="my-4 flex gap-1">
              {steps.map((s, i) => <span key={s} className={`min-w-0 flex-1 border-t-4 pt-1 text-xs capitalize ${i <= steps.indexOf(o.status) ? "border-brand font-bold" : "border-black/10 opacity-50"}`}>{s}</span>)}
            </div>
            <p className="mb-3 text-sm">{hint(o)}</p>
            <div className="flex flex-wrap gap-2">
              <Link href={`/dashboard/${area}/orders/${o._id}`} className="btn">View details</Link>
              {as === "seller" && o.status === "confirmed" && <button className="btn btn-fill" onClick={() => run(`/api/orders/${o._id}/status`, "PATCH", { status: "shipped" })}>Mark shipped</button>}
              {as === "buyer" && o.status === "shipped" && <button className="btn btn-fill" onClick={() => run(`/api/orders/${o._id}/status`, "PATCH", { status: "delivered" })}>Mark delivered</button>}
            </div>
            {as === "buyer" && o.status === "delivered" && (
              <form onSubmit={(e) => review(e, o._id)} className="mt-4 flex flex-wrap gap-2">
                <select name="rating" aria-label="Rating" className="p-2">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}</select>
                <input name="comment" required placeholder="Write your review" className="min-w-0 flex-1 p-2" />
                <button className="btn btn-fill">Submit review</button>
              </form>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
