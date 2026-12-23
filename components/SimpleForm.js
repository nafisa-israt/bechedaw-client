"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { sendData } from "@/lib/api";

export default function SimpleForm({ title, fields, path, method }) {
  const [me, setMe] = useState(null);
  const load = () => sendData("/api/users/me", "GET").then(setMe).catch((e) => toast.error(e.message));
  useEffect(() => { load(); }, []);

  async function submit(e) {
    e.preventDefault();
    try {
      const result = await sendData(path, method, Object.fromEntries(new FormData(e.currentTarget)));
      toast.success(result.message);
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  if (!me) return <p className="p-10">Loading...</p>;

  return (
    <form onSubmit={submit} className="max-w-lg space-y-3 p-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      {method === "POST" && me.application && <p className="rounded bg-accent/20 p-3">Application status: {me.application.status}</p>}
      {fields.map(([name, label]) => (
        <label key={name} className="block text-sm">
          {label}
          <input name={name} defaultValue={method === "PATCH" ? me.user[name] || "" : ""} required={method === "POST" || name === "name"} className="mt-1 w-full rounded border bg-white p-2" />
        </label>
      ))}
      <button className="rounded bg-brand px-5 py-2 text-white">Save</button>
    </form>
  );
}