"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ImageUpload from "@/components/ImageUpload";
import { getData, sendData } from "@/lib/api";

const field = "w-full rounded-lg border border-black/15 bg-white px-3 py-2";

export default function Page() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [version, setVersion] = useState(0);
  useEffect(() => { getData("/api/categories").then(setCategories).catch((e) => toast.error(e.message)); }, []);

  async function writeAI(e) {
    const form = e.currentTarget.form;
    if (!form.title.value) return toast.error("Write a title first");
    setLoading(true);
    try {
      const { text } = await sendData("/api/ai/describe", "POST", { title: form.title.value, condition: form.condition.value });
      form.description.value = text;
    } catch (error) { toast.error(error.message); }
    setLoading(false);
  }

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    data.images = data.images.split(",").filter(Boolean);
    if (!data.images.length) return toast.error("Upload at least one image");
    setLoading(true);
    try {
      await sendData("/api/listings", "POST", data);
      toast.success("Submitted for admin approval");
      form.reset();
      setVersion((v) => v + 1);
    } catch (error) { toast.error(error.message); }
    setLoading(false);
  }

  return (
    <form onSubmit={submit} className="mx-auto my-10 max-w-lg space-y-4 px-4">
      <h1 className="text-3xl font-bold">Create listing</h1>
      <input name="title" required placeholder="Title" className={field} />
      <textarea name="description" required rows={5} placeholder="Description" className={field} />
      <button type="button" onClick={writeAI} disabled={loading} className="text-sm font-semibold text-brand">✦ Write with AI</button>
      <select name="categoryId" required className={field}>
        <option value="">Select category</option>
        {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>
      <select name="condition" className={field}>{["new", "like-new", "used", "refurbished"].map((c) => <option key={c}>{c}</option>)}</select>
      <input name="price" type="number" min="1" required placeholder="Price (BDT)" className={field} />
      <input name="originalPrice" type="number" min="1" placeholder="Price when new (BDT)" className={field} />
      <input name="usedFor" required placeholder="Used for (e.g. 8 months)" className={field} />
      <input name="location" required placeholder="Location" className={field} />
      <ImageUpload key={version} name="images" multiple />
      <button disabled={loading} className="w-full rounded-lg bg-brand py-2.5 text-white disabled:opacity-60">{loading ? "Please wait..." : "Submit listing"}</button>
    </form>
  );
}