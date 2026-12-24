import Link from "next/link";
import Reveal from "@/components/Reveal";
import ListingCard from "@/components/ListingCard";
import HomeSections from "@/components/HomeSections";
import { getData } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function Home() {
  const listings = await getData("/api/listings?featured=true").then((r) => r.data).catch(() => []);
  const categories = await getData("/api/categories").catch(() => []);
  const names = Object.fromEntries(categories.map((c) => [c._id, c.name]));

  return (
    <>
      <div className="bg-brand px-4 py-20 text-center text-white" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.12) 1px, transparent 1px)", backgroundSize: "22px 22px" }}>
        <p className="mx-auto w-fit rounded-full border border-accent px-4 py-1 text-sm text-accent">Approved sellers · Reviewed listings</p>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
          Old to you. <span className="text-accent">New to someone.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-white/80">Buy and sell pre-owned goods safely in your community.</p>
        <form action="/listings" className="mx-auto mt-8 flex max-w-2xl gap-2 rounded-full bg-white p-2 shadow-2xl">
          <input name="search" placeholder="Search phone, table, books..." className="min-w-0 flex-1 rounded-full px-4 text-ink outline-none" />
          <button className="rounded-full bg-accent px-6 py-3 font-semibold text-ink">Search</button>
        </form>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <Link key={c._id} href={`/listings?category=${c._id}`} className="rounded-full bg-white/10 px-4 py-1.5 text-sm hover:bg-white/25">{c.name}</Link>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="rounded-full bg-accent px-7 py-3 font-semibold text-ink">Start Selling</Link>
          <Link href="/listings" className="rounded-full border border-white px-7 py-3 font-semibold">Explore Listings</Link>
        </div>
      </div>

      <div className="wrap">
        <Reveal>
          <h2>Featured Listings</h2>
          {listings.length === 0 && <p>No featured listings yet.</p>}
          <div className="grid-cards">
            {listings.map((item) => <ListingCard key={item._id} item={item} category={names[item.categoryId]} />)}
          </div>
        </Reveal>
      </div>

      <HomeSections categories={categories} />

      <section className="wrap">
        <div className="rounded-3xl bg-brand px-6 py-14 text-center text-white">
          <h2 className="mb-6 text-3xl font-extrabold">Have something you no longer use?</h2>
          <Link href="/register" className="btn btn-fill">Start Selling</Link>
        </div>
      </section>
    </>
  );
}