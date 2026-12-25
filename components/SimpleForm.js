"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import ImageUpload from "./ImageUpload";
import { sendData } from "@/lib/api";

export default function SimpleForm({ title, fields, path, method }) {
  const [me, setMe] = useState(null);
  const load = useCallback(() => {
    sendData("/api/users/me", "GET").then(setMe).catch((e) => toast.error(e.message));
  }, []);
  useEffect(() => { load(); }, [load]);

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
        <div key={name} className="text-sm">
          <p>{label}</p>
          {name === "image" || name === "nidOrDocument" ? (
            <ImageUpload name={name} initial={method === "PATCH" && me.user[name] ? [me.user[name]] : []} />
          ) : (
            <input name={name} aria-label={label} defaultValue={method === "PATCH" ? me.user[name] || "" : ""} required={method === "POST" || name === "name"} className="mt-1 w-full rounded border bg-white p-2" />
          )}
        </div>
      ))}
      <button className="rounded bg-brand px-5 py-2 text-white">Save</button>
    </form>
  );
}
