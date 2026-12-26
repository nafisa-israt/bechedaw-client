"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { API, sendData } from "@/lib/api";

export default function Receipt({ sessionId }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch(`${API}/api/orders/verify?session_id=${encodeURIComponent(sessionId || "")}`)
      .then(async (res) => {
        const result = await res.json();
        if (!res.ok || result.status === "sold") throw new Error(result.message);
        return sendData("/api/orders?as=buyer", "GET");
      })
      .then((r) => {
        const order = r.list.find((o) => o.paymentStatus === "paid");
        if (!order) throw new Error("No paid order found.");
        return sendData(`/api/extra/orders/${order._id}`, "GET");
      })
      .then(setData).catch((e) => setError(e.message));
  }, [sessionId]);
  if (error) return <p className="page">{error}</p>;
  if (!data) return <p className="page">Printing your receipt...</p>;
  const { order, transactionId } = data;
  const row = (a, b) => <p className="flex justify-between gap-4 py-1"><span>{a}</span><span className="text-right">{b}</span></p>;
  return (
    <div className="mx-auto max-w-sm px-4 py-12">
      <div className="rounded-3xl bg-brand p-6 text-center text-white"><p className="text-xl font-bold">Payment successful ✓</p><div className="mt-4 h-3 rounded-full bg-black/60" /></div>
      <div className="-mt-7 overflow-hidden px-6 pt-1">
        <div className="bg-[#fffdf5] p-6 text-sm shadow-xl" style={{ fontFamily: "'Courier Prime', monospace", animation: "feed 2.4s steps(30) both" }}>
          <p className="text-center text-2xl font-bold">BECHEDAW</p>
          <p className="border-b-2 border-dotted pb-3 text-center">{new Date(order.createdAt).toLocaleString()}</p>
          <div className="border-b-2 border-dotted py-3">{row(order.title, `৳${order.amount}`)}{row("Ship to", order.shippingAddress)}{row("Status", order.status)}</div>
          <p className="flex justify-between py-3 text-xl font-bold"><span>TOTAL</span><span>৳{order.amount.toLocaleString()}</span></p>
          <p className="break-all text-xs">{transactionId}</p>
          <div className="my-4 h-12" style={{ background: "repeating-linear-gradient(90deg,#222 0 2px,transparent 2px 4px,#222 4px 8px,transparent 8px 11px)" }} />
          <p className="text-center">Thank you for giving it a second life</p>
        </div>
      </div>
      <div className="mt-6 flex justify-center gap-3"><button className="btn" onClick={() => window.print()}>Download receipt</button><Link href="/" className="btn btn-fill">Home</Link></div>
    </div>
  );
}
