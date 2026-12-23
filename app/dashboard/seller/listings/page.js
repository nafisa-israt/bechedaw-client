"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { sendData } from "@/lib/api";

const field = "w-full rounded border bg-white p-2";

export default function Page() {
  const [list, setList] = useState(null);
  const [editing, setEditing] = useState("");
  const load = () => sendData("/api/users/listings", "GET").then(setList).catch((e) => toast.error(e.message));
  useEffect(() => { load(); }, []);

  async function run(id, method, body) {
    try {
      await sendData(`/api/users/listings/${id}`, method, body);
      toast.success("Done");
      setEditing("");
      load();
    } catch (e) {
      toast.error(e.message);
    }
  }
  function save(e, id) {
    e.preventDefault();
    run(id, "PATCH", Object.fromEntries(new FormData(e.currentTarget)));
  }

  if (!list) return <p className="p-10">Loading...</p>;

  return (
    <div className="space-y-3 p-6">
      <h1 className="text-3xl font-bold">My Listings</h1>
      {list.length === 0 && <p>No listings yet.</p>}
      {list.map((l) => (
        <div key={l._id} className="rounded border bg-white p-4">
          <p className="font-semibold">{l.title} · ৳{l.price}</p>
          <p className="mb-2 text-sm opacity-60">{l.status} · {l.views} views · {new Date(l.createdAt).toLocaleDateString()}</p>
          {l.status !== "sold" && <button onClick={() => setEditing(editing === l._id ? "" : l._id)} className="mr-4 underline">Edit</button>}
          <button onClick={() => confirm("Delete this listing?") && run(l._id, "DELETE")} className="text-red-600 underline">Delete</button>
          {editing === l._id && (
            <form onSubmit={(e) => save(e, l._id)} className="mt-3 space-y-2">
              <input name="title" defaultValue={l.title} required className={field} />
              <textarea name="description" defaultValue={l.description} required className={field} />
              <input name="price" type="number" min="1" defaultValue={l.price} required className={field} />
              <button className="rounded bg-brand px-4 py-2 text-white">Save</button>
            </form>
          )}
        </div>
      ))}
    </div>
  );
}