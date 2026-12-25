import Link from "next/link";
import Logo from "./Logo";

const links = [["Browse Listings", "/listings"], ["About Us", "/about"], ["Contact", "/contact"], ["Terms", "/terms"]];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink pb-24 pt-10 text-sm">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div><Logo /><p className="mt-3 opacity-70">Things you are done with, for people who need them.</p></div>
        <div className="flex flex-col gap-2">{links.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}</div>
        <div>
          <p>support@bechedaw.com</p>
          <a href="https://x.com" aria-label="X" className="my-2 inline-block text-xl">𝕏</a>
          <div className="flex gap-2"><input type="email" aria-label="Newsletter email" placeholder="Your email" className="min-w-0 flex-1 border-b border-ink bg-transparent py-2" /><button className="btn">Subscribe</button></div>
        </div>
      </div>
      <p className="wrap mt-8 opacity-60">© 2026 Bechedaw.com</p>
    </footer>
  );
}
