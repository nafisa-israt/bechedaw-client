import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import HomeSections from "@/components/HomeSections";
import Faq from "@/components/Faq";
import { getData } from "@/lib/api";
import Testimonials from "@/components/Testimonials";

export const dynamic = "force-dynamic";

export default async function Home() {
  const categories = await getData("/api/categories").catch(() => []);
  const featured = await getData("/api/listings?featured=true").then((r) => r.data).catch(() => []);
  const names = Object.fromEntries(categories.map((c) => [c._id, c.name]));
  const first = [...new Map(featured.map((i) => [i.categoryId, i])).values()];
  const listings = [...first, ...featured.filter((i) => !first.includes(i))].slice(0, 6);

  return (
    <>
      <section className="border-b border-black/10 bg-white">
        <div className="wrap grid items-center gap-12 py-16 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">Good things, used well, sold safely.</h1>
            <p className="mt-5 max-w-md text-lg opacity-65">Buy and sell pre-owned goods with approved sellers in your community.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn btn-fill">Start Selling</Link>
              <Link href="/listings" className="btn">Explore Listings</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {listings.slice(0, 3).map((item, i) => (
              <Link key={item._id} href={`/listings/${item._id}`} className={i === 0 ? "col-span-2" : ""}>
                <img src={item.images[0]} alt={item.title} className={`w-full rounded-2xl object-cover ${i === 0 ? "aspect-[16/9]" : "aspect-square"}`} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="title">Featured Listings</h2>
        {listings.length === 0 && <p>No featured listings yet.</p>}
        <div className="grid-cards">
          {listings.map((item) => <ListingCard key={item._id} item={item} category={names[item.categoryId]} />)}
        </div>
      </section>

      <HomeSections categories={categories} />
      <Testimonials />
      <Faq />
    </>
  );
}