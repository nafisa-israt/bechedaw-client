import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import ListingCard from "@/components/ListingCard";
import { getData } from "@/lib/api";

export const dynamic = "force-dynamic";

const steps = [["Create account", "Join as a buyer or seller."], ["List or browse", "Post an item or find one."], ["Pay securely", "Pay online."], ["Receive and review", "Rate your seller."]];
const reasons = ["Verified Sellers", "Moderated Listings", "Secure Payments", "Community Reviews", "AI Shopping Assistant"];

export default async function Home() {
  const listings = await getData("/api/listings?featured=true").then((r) => r.data).catch(() => []);
  const categories = await getData("/api/categories").catch(() => []);
  const names = Object.fromEntries(categories.map((c) => [c._id, c.name]));

  return (
    <>
      <div className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Old to you.<br />New to someone.</h1>
            <p>Buy from verified sellers, or sell what you no longer use.</p>
            <Link href="/register" className="btn btn-fill">Start Selling</Link>
            <Link href="/listings" className="btn">Explore Listings</Link>
          </div>
          <div className="hero-photos">
            <Image src="/items/phone.jpg" alt="Used phone" width={640} height={480} />
            <Image src="/items/table.jpg" alt="Study table" width={640} height={480} />
            <Image src="/items/books.jpg" alt="Books" width={640} height={480} />
          </div>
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
        <Reveal>
          <h2>Popular Categories</h2>
          <div className="rows">
            {categories.map((c) => <Link key={c._id} href={`/listings?category=${c._id}`}>{c.name} →</Link>)}
          </div>
        </Reveal>
        <Reveal>
          <h2>How Bechedaw.com Works</h2>
          <div className="rows">
            {steps.map(([title, text], i) => <div key={title}>{i + 1}. {title}<small>{text}</small></div>)}
          </div>
        </Reveal>
        <Reveal>
          <h2>Why Choose Bechedaw.com?</h2>
          <div className="rows">{reasons.map((r) => <div key={r}>✓ {r}</div>)}</div>
        </Reveal>
        <Reveal>
          <h2>Have something you no longer use?</h2>
          <Link href="/register" className="btn btn-fill">Start Selling</Link>
        </Reveal>
      </div>
    </>
  );
}