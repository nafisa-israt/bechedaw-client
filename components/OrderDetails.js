"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { sendData } from "@/lib/api";

const steps = ["pending", "confirmed", "shipped", "delivered"];

export default function OrderDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const load = useCallback(() => { sendData(`/api/extra/orders/${id}`, "GET").then(setData).catch((e) => toast.error(e.message)); }, [id]);
  useEffect(load, [load]);
  if (!data) return <p className="p-6">Loading...</p>;
  const { order, seller, isBuyer, transactionId } = data;

  async function delivered() {
    try {
      await sendData(`/api/orders/${id}/status`, "PATCH", { status: "delivered" });
      load();
    } catch (e) { toast.error(e.message); }
  }

  return (
    <div className="max-w-xl space-y-3 p-6">
      <h1 className="text-3xl font-bold">{order.title}</h1>
      <p className="break-all text-sm">Order #{order._id}</p>
      <p>Amount: ৳{order.amount} · Payment: {order.paymentStatus} · Status: {order.status}</p>
      <p>Seller: {seller.name} · {seller.phone || seller.email}</p>
      <p>Address: {order.shippingAddress}</p>
      <div className="flex gap-2">{steps.map((s, i) => <span key={s} className={`flex-1 border-t-4 pt-1 text-xs ${i <= steps.indexOf(order.status) ? "border-brand font-bold" : "border-black/10"}`}>{s}</span>)}</div>
      {transactionId && <p className="break-all text-sm">Transaction: {transactionId}</p>}
      {order.paymentStatus === "paid" && <button className="btn mr-2" onClick={() => window.print()}>Download receipt</button>}
      {isBuyer && order.status === "shipped" && <button className="btn" onClick={delivered}>Mark as Delivered</button>}
      {isBuyer && order.status === "delivered" && <Link href="../orders" className="btn">Leave a Review</Link>}
      <p><Link href={`/listings/${order.listingId}`} className="underline">View listing</Link></p>
    </div>
  );
}