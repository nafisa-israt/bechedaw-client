"use client";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { sendData } from "@/lib/api";

const box = "rounded border bg-white p-2 text-sm";
const filters = {
  users: { search: null, role: ["user", "seller", "admin"] },
  sellers: { search: null, sellerStatus: ["pending", "approved", "rejected"] },
  listings: { search: null, status: ["pending", "approved", "rejected", "sold", "deleted"], sort: ["price"] },
  orders: { search: null, status: ["pending", "confirmed", "shipped", "delivered", "refunded"], paymentStatus: ["unpaid", "paid", "refunded"], date: "date" },
};

export default function Page() {
  const { section } = useParams();
  return <Section key={section} section={section} />;
}

function Section({ section }) {
  const api = section === "sellers" ? "users" : section;
  const [data, setData] = useState(null);
  const [query, setQuery] = useState(section === "sellers" ? "role=seller" : "");
  const [open, setOpen] = useState(null);

  const load = useCallback(() => {
    sendData(`/api/manage/${api}?${query}`, "GET").then(setData).catch((e) => toast.error(e.message));
  }, [api, query]);
  useEffect(load, [load]);

  async function run(path, method, body) {
    if (method !== "POST" && !confirm("Are you sure?")) return;
    try {
      await sendData(`/api/manage/${path}`, method, body);
      toast.success("Done");
      setOpen(null);
      load();
    } catch (e) {
      toast.error(e.message);
    }
  }
  function filter(e) {
    e.preventDefault();
    const values = new URLSearchParams(new FormData(e.currentTarget));
    if (section === "sellers") values.set("role", "seller");
    setQuery(String(values));
  }
  async function details(id) {
    try {
      setOpen({ id, ...(await sendData(`/api/manage/users/${id}`, "GET")) });
    } catch (e) {
      toast.error(e.message);
    }
  }
  function saveCategory(e, id) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    if (!id) e.currentTarget.reset();
    run(id ? `categories/${id}` : "categories", id ? "PUT" : "POST", body);
  }

  if (!data) return <p className="p-6">Loading...</p>;

  if (section === "analytics") {
    return (
      <div className="grid gap-4 p-6 lg:grid-cols-2">
        {Object.entries(data).map(([title, rows]) => {
          const max = Math.max(1, ...rows.map((r) => r.value));
          return (
            <div key={title} className="rounded-xl border bg-white p-4">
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
        })}
      </div>
    );
  }

  const Btn = ({ path, method = "PATCH", action, label }) => (
    <button onClick={() => run(path, method, action && { action })} className="mr-2 rounded border px-3 py-1 text-sm">{label}</button>
  );
  const categoryForm = (item = {}) => (
    <form onSubmit={(e) => saveCategory(e, item._id)} className="flex flex-wrap gap-2">
      <input name="name" required placeholder="Name" defaultValue={item.name} className={box} />
      <input name="description" placeholder="Description" defaultValue={item.description} className={box} />
      <input name="image" placeholder="Image link" defaultValue={item.image} className={box} />
      <select name="isActive" defaultValue={String(item.isActive ?? true)} className={box}>
        <option value="true">Active</option><option value="false">Inactive</option>
      </select>
      <button className="rounded bg-brand px-4 text-white">{item._id ? "Update" : "Add"}</button>
    </form>
  );

  return (
    <div className="space-y-3 p-6">
      <h1 className="text-3xl font-bold capitalize">{section === "payments" ? "Transactions" : section}</h1>
      {filters[section] && (
        <form onSubmit={filter} className="flex flex-wrap gap-2">
          {Object.entries(filters[section]).map(([name, type]) =>
            Array.isArray(type) ? (
              <select key={name} name={name} className={box}>
                <option value="">All {name}</option>
                {type.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : <input key={name} name={name} type={type || "text"} placeholder={name} className={box} />
          )}
          <button className="rounded bg-brand px-4 text-white">Filter</button>
        </form>
      )}
      {section === "payments" && <p className="font-bold">Revenue: ৳{data.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0)}</p>}
      {section === "categories" && categoryForm()}
      {data.length === 0 && <p>Nothing found.</p>}
      {data.map((x) => (
        <div key={x._id} className="rounded border bg-white p-4 text-sm">
          {api === "users" && <>
            <p className="mb-2 break-all"><b>{x.name}</b> · {x.email} · {x.role} {x.sellerStatus} {x.isBanned && "· BANNED"}</p>
            <Btn path={`users/${x._id}`} action={x.isBanned ? "unban" : "ban"} label={x.isBanned ? "Unban" : "Ban"} />
            {x.role === "user" && <Btn path={`users/${x._id}`} action="promote" label="Make seller" />}
            <button onClick={() => details(x._id)} className="underline">Details</button>
            {open?.id === x._id && (
              <div className="mt-2 border-t pt-2">
                <p>Phone: {x.phone || "-"} · Address: {x.address || "-"}</p>
                {open.orders.map((o) => <p key={o._id}>Order: {o.title} · {o.status}</p>)}
                {open.listings.map((l) => <p key={l._id}>Listing: {l.title} · {l.status}</p>)}
                {open.sales.map((o) => <p key={o._id}>Sale: {o.title} · ৳{o.amount}</p>)}
              </div>
            )}
          </>}
          {section === "listings" && <>
            <p className="mb-2"><b>{x.title}</b> · ৳{x.price} · {x.status} {x.isFeatured && "· featured"}</p>
            {x.status === "pending" && <><Btn path={`listings/${x._id}`} action="approve" label="Approve" /><Btn path={`listings/${x._id}`} action="reject" label="Reject" /></>}
            {x.status !== "sold" && <><Btn path={`listings/${x._id}`} action={x.isFeatured ? "unfeature" : "feature"} label={x.isFeatured ? "Unfeature" : "Feature"} /><Btn path={`listings/${x._id}`} action="remove" label="Remove" /></>}
          </>}
          {section === "categories" && <>{categoryForm(x)}<div className="mt-2"><Btn path={`categories/${x._id}`} method="DELETE" label="Delete" /></div></>}
          {section === "orders" && <>
            <p className="mb-2 break-all"><b>{x.title}</b> · ৳{x.amount} · {x.status} · {x.paymentStatus}<br />#{x._id} · {new Date(x.createdAt).toLocaleString()} · {x.shippingAddress}</p>
            {x.paymentStatus === "paid" && <Btn path={`orders/${x._id}`} label="Refund" />}
          </>}
          {section === "payments" && <p className="break-all">{x.transactionId}<br />Order {x.orderId} · {x.buyer} → {x.seller} · ৳{x.amount} · {x.method} · {x.status}</p>}
          {section === "reviews" && <><p className="mb-2">{"★".repeat(x.rating)} {x.comment}</p><Btn path={`reviews/${x._id}`} method="DELETE" label="Remove" /></>}
        </div>
      ))}
    </div>
  );
}