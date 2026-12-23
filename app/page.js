import Link from "next/link";
import Reveal from "@/components/Reveal";
import ListingCard from "@/components/ListingCard";
import { getData } from "@/lib/api";

export const dynamic = "force-dynamic";

const steps = [
  ["📝", "Create account", "Join as a buyer or seller."],
  ["🔍", "List or browse", "Post your item or find one."],
  ["🔒", "Pay securely", "Complete payment online."],
  ["⭐", "Receive and review", "Rate your seller."],
];
const reasons = ["Verified Sellers", "Moderated Listings", "Secure Payments", "Community Reviews", "AI Shopping Assistant"];
const card = "rounded-xl border border-black/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md";

export default async function Home() {
  const [listings, categories] = await Promise.all([
    getData("/api/listings?featured=true").then((r) => r.data).catch(() => []),
    getData("/api/categories").catch(() => []),
  ]);
  const names = Object.fromEntries(categories.map((c) => [c._id, c.name]));

  return (
    <>
      <div className="bg-brand text-white">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">Good things deserve a second home</h1>
          <p className="mt-4 max-w-xl text-white/80">Buy from verified sellers, or sell what you no longer use.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="rounded-lg bg-accent px-6 py-3 font-medium text-ink">Start Selling</Link>
            <Link href="/listings" className="rounded-lg border border-white/50 px-6 py-3">Explore Listings</Link>
          </div>
        </div>
      </div>

      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Featured Listings</h2>
        {listings.length === 0 && <p>No featured listings yet.</p>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((item) => <ListingCard key={item._id} item={item} category={names[item.categoryId]} />)}
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Popular Categories</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
          {categories.map((c) => (
            <Link key={c._id} href={`/listings?category=${c._id}`} className={`${card} text-center font-medium`}>{c.name}</Link>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">How Bechedaw.com Works</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {steps.map(([icon, title, text]) => (
            <div key={title} className={card}>
              <p className="text-3xl">{icon}</p>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="text-sm text-black/60">{text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Why Choose Bechedaw.com?</h2>
        <div className="flex flex-wrap gap-3">
          {reasons.map((r) => <span key={r} className={card}>✓ {r}</span>)}
        </div>
      </Reveal>

      <Reveal>
        <div className="rounded-2xl bg-ink p-10 text-center text-white">
          <h2 className="text-2xl font-bold">Have something you no longer use?</h2>
          <Link href="/register" className="mt-5 inline-block rounded-lg bg-accent px-6 py-3 text-ink">Start Selling</Link>
        </div>
      </Reveal>
    </>
  );
}