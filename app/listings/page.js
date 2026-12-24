import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import { getData } from "@/lib/api";

const box = "w-full rounded-lg border border-black/15 bg-white px-3 py-2.5 text-sm";

export default async function Page({ searchParams }) {
  const query = await searchParams;
  const [result, categories] = await Promise.all([
    getData(`/api/listings?${new URLSearchParams(query)}`),
    getData("/api/categories"),
  ]);
  const names = Object.fromEntries(categories.map((c) => [c._id, c.name]));

  return (
    <div className="wrap py-10">
      <h1 className="mb-6 text-center text-3xl font-extrabold">Browse Listings</h1>
      <form key={JSON.stringify(query)} className="mb-10 grid grid-cols-2 gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-sm md:grid-cols-4">
        <input name="search" placeholder="Search" defaultValue={query.search} className={box} />
        <select name="category" defaultValue={query.category} className={box}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select name="condition" defaultValue={query.condition} className={box}>
          <option value="">Any condition</option>
          {["new", "like-new", "used", "refurbished"].map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="location" placeholder="Location" defaultValue={query.location} className={box} />
        <input name="min" type="number" placeholder="Min price" defaultValue={query.min} className={box} />
        <input name="max" type="number" placeholder="Max price" defaultValue={query.max} className={box} />
        <select name="sort" defaultValue={query.sort} className={box}>
          <option value="newest">Newest</option>
          <option value="popular">Popular</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
        <button className="rounded-lg bg-brand text-sm font-semibold text-white">Apply</button>
      </form>

      {result.data.length === 0 && <p className="text-center">No listings found. Try changing the filters.</p>}
      <div className="grid-cards">
        {result.data.map((item) => <ListingCard key={item._id} item={item} category={names[item.categoryId]} />)}
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((n) => (
          <Link key={n} href={{ query: { ...query, page: n } }} className={`rounded-lg border bg-white px-4 py-2 text-sm ${n === result.page ? "font-bold text-brand" : ""}`}>{n}</Link>
        ))}
      </div>
    </div>
  );
}