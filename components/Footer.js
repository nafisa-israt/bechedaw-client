import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <h2 className="text-xl font-bold">Bechedaw.com</h2>
          <p className="mt-2 text-sm text-white/70">Buy and sell pre-owned goods in your community.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/listings">Browse Listings</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <div className="text-sm">
          <p>support@bechedaw.com</p>
          <a href="https://x.com" aria-label="X" className="my-3 inline-block text-xl">𝕏</a>
          <p className="mb-2">Get new listings by email</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Your email" className="min-w-0 flex-1 rounded-lg bg-white px-3 py-2 text-ink" />
            <button className="rounded-lg bg-accent px-4 text-ink">Subscribe</button>
          </div>
        </div>
      </div>
      <p className="pb-4 text-center text-xs text-white/60">© 2026 Bechedaw.com</p>
    </footer>
  );
}