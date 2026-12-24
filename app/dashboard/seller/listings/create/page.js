"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getData, sendData } from "@/lib/api";

const field = "w-full rounded-lg border border-black/15 bg-white px-3 py-2";

export default function Page() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getData("/api/categories").then(setCategories).catch((e) => toast.error(e.message));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    data.images = data.images.split(",").map((url) => url.trim()).filter(Boolean);
    setLoading(true);
    try {
      await sendData("/api/listings", "POST", data);
      toast.success("Submitted for admin approval");
      form.reset();
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto my-10 max-w-lg space-y-4 px-4">
      <h1 className="text-3xl font-bold">Create listing</h1>
      <input name="title" required placeholder="Title" className={field} />
      <textarea name="description" required rows={5} placeholder="Description" className={field} />
      <select name="categoryId" required className={field}>
        <option value="">Select category</option>
        {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>
      <select name="condition" className={field}>
        {["new", "like-new", "used", "refurbished"].map((c) => <option key={c}>{c}</option>)}
      </select>
      <input name="price" type="number" min="1" required placeholder="Price (BDT)" className={field} />
      <input name="location" required placeholder="Location" className={field} />
      <input name="usedFor" required placeholder="Used for (e.g. 8 months)" className={field} />
<input name="originalPrice" type="number" min="1" placeholder="Price when new (BDT)" className={field} />
      <input name="images" required placeholder="Image URLs (https, comma separated)" className={field} />
      <button disabled={loading} className="w-full rounded-lg bg-brand py-2.5 text-white disabled:opacity-60">
        {loading ? "Submitting..." : "Submit listing"}
      </button>
    </form>
  );
}