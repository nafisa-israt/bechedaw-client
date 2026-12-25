"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { sendData } from "@/lib/api";

export default function Page() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const load = useCallback(() => {
    sendData("/api/admin/overview", "GET").then(setData).catch((e) => setError(e.message));
  }, []);
  useEffect(() => { load(); }, [load]);

  async function decide(path, status) {
    if (!confirm(`Mark as ${status}?`)) return;
    try {
      await sendData(path, "PATCH", { status });
      toast.success(`Marked as ${status}`);
      load();
    } catch (e) {
      toast.error(e.message);
    }
  }

  if (error) return <p className="p-10">{error}</p>;
  if (!data) return <p className="p-10">Loading...</p>;

  const row = (id, text, path) => (
    <div key={id} className="flex flex-wrap items-center gap-2 rounded-lg border bg-white p-3">
      <span className="flex-1">{text}</span>
      <button onClick={() => decide(path, "approved")} className="rounded bg-brand px-3 py-1 text-sm text-white">Approve</button>
      <button onClick={() => decide(path, "rejected")} className="rounded border border-red-600 px-3 py-1 text-sm text-red-600">Reject</button>
    </div>
  );
  const cards = [["Users", data.users], ["Orders", data.orders], ...data.statuses.map((s) => [`${s._id} listings`, s.count])];

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map(([name, value]) => <div key={name} className="rounded-xl bg-white p-4 shadow-sm"><p className="text-sm opacity-60">{name}</p><p className="text-2xl font-bold">{value}</p></div>)}
      </div>
      <h2 className="text-xl font-semibold">Pending sellers</h2>
      {data.pendingSellers.length === 0 && <p>No pending sellers.</p>}
      {data.pendingSellers.map((u) => row(u._id, `${u.name} (${u.email})`, `/api/admin/sellers/${u._id}`))}
      <h2 className="text-xl font-semibold">Pending listings</h2>
      {data.pendingListings.length === 0 && <p>No pending listings.</p>}
      {data.pendingListings.map((l) => row(l._id, `${l.title} - BDT ${l.price}`, `/api/listings/${l._id}/status`))}
    </div>
  );
}
