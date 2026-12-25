"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ImageUpload from "@/components/ImageUpload";
import { sendData } from "@/lib/api";

const field = "w-full rounded-lg border bg-white px-3 py-2";

export default function Page() {
  const { id } = useParams();
  const router = useRouter();
  const [item, setItem] = useState(null);
  useEffect(() => {
    sendData("/api/users/listings", "GET").then((list) => setItem(list.find((l) => l._id === id) || false)).catch((e) => toast.error(e.message));
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    data.images = data.images.split(",").filter(Boolean);
    try {
      await sendData(`/api/edit/${id}`, "PUT", data);
      toast.success("Sent for approval again");
      router.push("/dashboard/seller/listings");
    } catch (error) { toast.error(error.message); }
  }

  if (item === null) return <p className="p-6">Loading...</p>;
  if (!item || item.status === "sold") return <p className="p-6">This listing cannot be edited.</p>;
  return (
    <form onSubmit={submit} className="max-w-lg space-y-3 p-6">
      <h1 className="text-3xl font-bold">Edit listing</h1>
      <input name="title" defaultValue={item.title} required className={field} />
      <textarea name="description" defaultValue={item.description} required rows={5} className={field} />
      <input name="price" type="number" min="1" defaultValue={item.price} required className={field} />
      <ImageUpload name="images" initial={item.images} multiple />
      <button className="btn btn-fill">Save</button>
    </form>
  );
}