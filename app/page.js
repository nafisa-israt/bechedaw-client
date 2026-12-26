import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import Handover from "@/components/Handover";
import Rail from "@/components/Rail";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import { getData } from "@/lib/api";

export const dynamic = "force-dynamic";

const steps = [["Create your account", "Join as a buyer or a seller."], ["List or browse", "Post an item or find one."], ["Pay securely", "Every payment is verified."], ["Receive and review", "Then rate your seller."]];
const reasons = ["Verified Sellers", "Moderated Listings", "Secure Payments", "Community Reviews", "AI Shopping Assistant"];

export default async function Home() {
  const categories = await getData("/api/categories").catch(() => []);
  const featured = await getData("/api/listings?featured=true").then((r) => r.data).catch(() => []);
  const names = Object.fromEntries(categories.map((c) => [c._id, c.name]));
  const first = [...new Map(featured.map((i) => [i.categoryId, i])).values()];
  const listings = [...first, ...featured.filter((i) => !first.includes(i))].slice(0, 6);

  return (
    <>
      <section className="border-b-2 border-ink bg-accent">
        <div className="wrap grid items-center gap-12 py-16 md:grid-cols-2">
          <div>
            <p className="w-fit rounded-full bg-ink px-4 py-1 text-sm font-bold text-white">The second-hand marketplace</p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] md:text-7xl">You used it. Let someone love it again.</h1>
            <p className="mt-5 max-w-md text-lg">Buy and sell pre-owned goods with approved sellers near you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn btn-fill">Start Selling</Link>
              <Link href="/listings" className="btn bg-white">Explore Listings</Link>
            </div>
          </div>
          <Handover item={listings[0]} />
        </div>
      </section>

      <Rail items={featured.slice(0, 12)} />

      <section className="wrap section">
        <h2>Featured Listings</h2>
        {listings.length === 0 && <p>No featured listings yet.</p>}
        <div className="grid-cards">{listings.map((item) => <ListingCard key={item._id} item={item} category={names[item.categoryId]} />)}</div>
      </section>

      <section className="wrap">
        <h2 className="title">Popular Categories</h2>
        <div className="rows">{categories.map((c) => <Link key={c._id} href={`/listings?category=${c._id}`} className="text-xl transition hover:-rotate-2">{c.name} →</Link>)}</div>
      </section>

      <section className="wrap section">
        <h2>How Bechedaw.com Works</h2>
        <div className="rows">{steps.map(([name, text], i) => <div key={name}><span className="text-4xl">{i + 1}</span><p>{name}</p><p className="text-sm font-normal">{text}</p></div>)}</div>
      </section>

      <section className="wrap">
        <h2 className="title">Why Choose Bechedaw.com?</h2>
        <div className="flex flex-wrap gap-3">{reasons.map((r) => <span key={r} className="rounded-full border-2 border-ink bg-white px-5 py-3 font-bold">✓ {r}</span>)}</div>
      </section>

      <Testimonials />
      <div className="mt-16"><Faq /></div>

      <section className="wrap text-center">
        <h2 className="mb-6 text-4xl font-extrabold">Something gathering dust at home?</h2>
        <Link href="/register" className="btn btn-fill">Start Selling</Link>
      </section>
    </>
  );
}
