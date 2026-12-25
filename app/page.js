import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import { getData } from "@/lib/api";

export const dynamic = "force-dynamic";

const reasons = [["Verified Sellers", "Approved by an admin."], ["Moderated Listings", "Checked before going live."], ["Secure Payments", "Verified on our server."], ["Community Reviews", "Written after delivery."], ["AI Shopping Assistant", "Describe what you need."]];

export default async function Home() {
  const categories = await getData("/api/categories").catch(() => []);
  const featured = await getData("/api/listings?featured=true").then((r) => r.data).catch(() => []);
  const names = Object.fromEntries(categories.map((c) => [c._id, c.name]));
  const first = [...new Map(featured.map((i) => [i.categoryId, i])).values()];
  const listings = [...first, ...featured.filter((i) => !first.includes(i))].slice(0, 6);

  return (
    <>
      <section className="wrap grid items-center gap-12 py-16 md:grid-cols-2">
        <div>
          <h1 className="text-5xl font-bold leading-tight md:text-6xl">Good things, used well, <em className="text-brick">sold safely.</em></h1>
          <p className="mt-5 max-w-md text-lg opacity-70">Buy and sell pre-owned goods with approved sellers in your community.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="btn btn-fill">Start Selling</Link>
            <Link href="/listings" className="btn text-brand">Explore Listings</Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {listings.slice(0, 3).map((item, i) => (
            <Link key={item._id} href={`/listings/${item._id}`} className={`rounded-2xl bg-white p-2 shadow-lg transition hover:rotate-0 ${i === 0 ? "row-span-2 -rotate-2" : "rotate-2"}`}>
              <img src={item.images[0]} alt={item.title} className={`w-full rounded-xl object-cover ${i === 0 ? "h-full" : "aspect-square"}`} />
            </Link>
          ))}
        </div>
      </section>

      <Story />

      <section className="wrap section">
        <h2 className="title">Featured Listings</h2>
        {listings.length === 0 && <p>No featured listings yet.</p>}
        <div className="grid-cards">{listings.map((item) => <ListingCard key={item._id} item={item} category={names[item.categoryId]} />)}</div>
      </section>

      <section className="wrap">
        <h2 className="title">Popular Categories</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {categories.map((c) => (
            <Link key={c._id} href={`/listings?category=${c._id}`} className="flex justify-between rounded-2xl border border-brand/20 bg-white px-6 py-7 text-lg font-bold transition hover:bg-brand hover:text-white">{c.name}<span>→</span></Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2 className="title">Why Choose Bechedaw.com?</h2>
        <div className="rows">{reasons.map(([name, text]) => <div key={name}>{name}<p className="text-sm font-normal opacity-65">{text}</p></div>)}</div>
      </section>

      <Testimonials />
      <Faq />

      <section className="wrap text-center">
        <h2 className="mb-6 text-3xl font-bold">Have something you no longer use?</h2>
        <Link href="/register" className="btn btn-fill mb-16">Start Selling</Link>
      </section>
    </>
  );
}
