"use client";
import { use, useState } from "react";
import toast from "react-hot-toast";
import { sendData } from "@/lib/api";

export default function Page({ params }) {
  const { id } = use(params);
  const [loading, setLoading] = useState(false);
  async function pay(e) {
    e.preventDefault();
    const address = new FormData(e.currentTarget).get("address");
    setLoading(true);
    try {
      const { url } = await sendData("/api/orders/checkout", "POST", { listingId: id, address });
      window.location.href = url;
    } catch (error) {
      toast.error(error.message);
      setLoading(false);
    }
  }
  return (
    <form onSubmit={pay} className="mx-auto max-w-md space-y-4 px-4 py-12">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <textarea name="address" required placeholder="Shipping address" className="w-full rounded border bg-white p-3" />
      <button disabled={loading} className="btn btn-fill">{loading ? "Processing..." : "Pay now"}</button>
    </form>
  );
}