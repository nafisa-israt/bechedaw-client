import Link from "next/link";
import { getData } from "@/lib/api";

export const dynamic = "force-dynamic";

const icons = { Electronics: "📱", Furniture: "🪑", Vehicles: "🚲", Books: "📚", Fashion: "👕", "Home Appliances": "🧺" };

export default async function Page() {
  const categories = await getData("/api/categories").catch(() => []);
  return (
    <div className="wrap py-12">
      <h1 className="mb-8 text-center text-4xl font-extrabold text-brand">Categories</h1>
      {categories.length === 0 && <p className="text-center">No categories found.</p>}
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
        {categories.map((c) => (
          <Link key={c._id} href={`/listings?category=${c._id}`} className="rounded-2xl border border-black/10 bg-white p-8 text-center transition hover:-translate-y-1 hover:bg-brand hover:text-white hover:shadow-xl">
            <span className="text-4xl">{icons[c.name] || "📦"}</span>
            <p className="mt-3 text-lg font-bold">{c.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}