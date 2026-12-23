import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink py-10 text-white">
      <div className="wrap grid gap-8 text-sm md:grid-cols-3">
        <div><Logo light /><p className="mt-3 opacity-70">Buy and sell pre-owned goods in your community.</p></div>
        <div className="flex flex-col gap-2">
          <Link href="/listings">Browse Listings</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <div>
          <p>support@bechedaw.com</p>
          <a href="https://x.com" aria-label="X" className="my-3 inline-block text-xl">𝕏</a>
          <div className="flex gap-2">
            <input type="email" placeholder="Newsletter email" className="min-w-0 flex-1 rounded bg-white px-3 py-2 text-ink" />
            <button className="rounded bg-accent px-4 text-ink">Subscribe</button>
          </div>
        </div>
      </div>
      <p className="mt-8 text-center text-xs opacity-60">© 2026 Bechedaw.com</p>
    </footer>
  );
}