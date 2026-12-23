import Link from "next/link";

export default function Home() {
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto max-w-6xl px-4 py-24">
        <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
          Good things deserve a second home
        </h1>
        <p className="mt-4 max-w-xl text-white/80">
          Buy from verified sellers, or sell what you no longer use.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/register" className="rounded-lg bg-accent px-6 py-3 font-medium text-ink">Start Selling</Link>
          <Link href="/listings" className="rounded-lg border border-white/50 px-6 py-3">Explore Listings</Link>
        </div>
      </div>
    </section>
  );
}