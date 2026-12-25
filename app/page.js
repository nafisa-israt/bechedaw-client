import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import Handover from "@/components/Handover";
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
          <h1 className="text-5xl font-bold leading-tight md:text-6xl">Good things, used well, <em className="text-brick">sold on.</em></h1>
          <p className="mt-5 max-w-md text-lg opacity-70">That study table, last year’s phone, your HSC books: someone nearby needs them. Sellers are approved before they can post.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="btn btn-fill">Start Selling</Link>
            <Link href="/listings" className="btn text-brand">Explore Listings</Link>
          </div>
        </div>
        <Handover item={listings[0]} />
      </section>

      <section className="border-y border-ink">
        <ol className="wrap grid md:grid-cols-4">
          {[["Create your account", "Join as a buyer or a seller."], ["List or browse", "Post an item, or find one near you."], ["Pay securely", "Our server verifies every payment."], ["Receive and review", "Confirm delivery, then rate the seller."]].map(([name, text], i) => (
            <li key={name} className="border-ink/20 py-6 md:border-l md:px-5"><b className="text-brick">{i + 1}. {name}</b><p className="text-sm">{text}</p></li>
          ))}
        </ol>
      </section>

      <section className="wrap section">
        <h2 className="title">Featured Listings</h2>
        {listings.length === 0 && <p>No featured listings yet.</p>}
        <div className="grid-cards">{listings.map((item) => <ListingCard key={item._id} item={item} category={names[item.categoryId]} />)}</div>
      </section>

      <section className="wrap">
        <h2 className="title">Popular Categories</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {categories.map((c) => (
            <Link key={c._id} href={`/listings?category=${c._id}`} className="flex justify-between border-t border-ink py-5 text-lg font-bold hover:text-brick">{c.name}<span>→</span></Link>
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
