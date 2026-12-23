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
      <div className="bg-brand bg-cover bg-center px-4 py-24 text-center text-white" style={{ backgroundImage: "linear-gradient(rgba(10,35,28,.72), rgba(10,35,28,.72)), url(/items/hero.jpg)" }}>
        <h1 className="text-4xl font-extrabold md:text-5xl">Find it used. Buy it safely.</h1>
        <p className="mx-auto mt-4 max-w-xl text-white/85">Pre-owned goods from approved sellers in your community.</p>
        <form action="/listings" className="mx-auto mt-8 flex max-w-2xl gap-2 rounded-lg bg-white p-2">
          <input name="search" placeholder="What are you looking for?" className="min-w-0 flex-1 px-3 text-ink outline-none" />
          <button className="rounded-md bg-accent px-6 py-3 font-semibold text-ink">Search</button>
        </form>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="rounded-md bg-accent px-6 py-3 font-semibold text-ink">Start Selling</Link>
          <Link href="/listings" className="rounded-md border border-white px-6 py-3 font-semibold">Explore Listings</Link>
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