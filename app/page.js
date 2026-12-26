import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import Handover from "@/components/Handover";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import { getData } from "@/lib/api";

export const dynamic = "force-dynamic";

const steps = [["Create your account", "Join as a buyer or a seller."], ["List or browse", "Post an item or find one."], ["Pay securely", "Every payment is verified."], ["Receive and review", "Then rate your seller."]];
const reasons = ["Verified Sellers", "Moderated Listings", "Secure Payments", "Community Reviews", "AI Shopping Assistant"];
const colors = ["bg-brick", "bg-teal", "bg-rani", "bg-brand", "bg-[#8a4b32]", "bg-[#6b5b95]"];
const big = { fontFamily: "Anton, sans-serif" };

export default async function Home() {
  const categories = await getData("/api/categories").catch(() => []);
  const featured = await getData("/api/listings?featured=true").then((r) => r.data).catch(() => []);
  const names = Object.fromEntries(categories.map((c) => [c._id, c.name]));
  const first = [...new Map(featured.map((i) => [i.categoryId, i])).values()];
  const listings = [...first, ...featured.filter((i) => !first.includes(i))].slice(0, 6);

  return (
    <>
      <section className="bg-brick text-white" style={{ backgroundImage: "linear-gradient(160deg,#8f2a1c,#c23b22 45%,#e07a3f)" }}>
        <div className="wrap grid items-end gap-10 pt-14 md:grid-cols-2">
          <div className="pb-14">
            <p className="text-5xl uppercase leading-[.95] md:text-8xl" style={big}>Old shirt.<br /><span className="text-accent">New story.</span></p>
            <p className="mt-6 max-w-md text-lg">Sell what you have finished loving, to someone who is about to start. Pre-owned goods from approved sellers.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn border-accent bg-accent text-ink">Start Selling</Link>
              <Link href="/listings" className="btn">Explore Listings</Link>
            </div>
          </div>
          <Handover />
        </div>
      </section>
      <div className="awning" />

      <div className="-rotate-1 overflow-hidden bg-brand py-3 text-2xl uppercase text-paper" style={big}>
        <div className="slide">{[...reasons, ...reasons].map((r, i) => <span key={i} className="px-6">{r} <span className="text-rani">✻</span></span>)}</div>
      </div>

      <section className="wrap section">
        <h2>Featured Listings</h2>
        {listings.length === 0 && <p>No featured listings yet.</p>}
        <div className="grid-cards">{listings.map((item) => <ListingCard key={item._id} item={item} category={names[item.categoryId]} />)}</div>
      </section>

      <section className="wrap">
        <h2 className="title">Popular Categories</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((c, i) => <Link key={c._id} href={`/listings?category=${c._id}`} className={`${colors[i % 6]} flex h-36 items-end rounded-t-full p-5 text-2xl uppercase text-white transition hover:-translate-y-2`} style={big}>{c.name} →</Link>)}
        </div>
      </section>

      <section className="wrap section">
        <h2>How Bechedaw.com Works</h2>
        <div className="rows">{steps.map(([name, text], i) => <div key={name}><span className="text-5xl text-rani" style={big}>0{i + 1}</span><p>{name}</p><p className="text-sm font-normal">{text}</p></div>)}</div>
      </section>

      <section className="wrap">
        <h2 className="title">Why Choose Bechedaw.com?</h2>
        <div className="flex flex-wrap gap-4">{reasons.map((r, i) => <span key={r} className={`${colors[i % 6]} rounded-full px-6 py-4 font-bold text-white`}>{r}</span>)}</div>
      </section>

      <Testimonials />
      <div className="mt-16"><Faq /></div>
    </>
  );
}
