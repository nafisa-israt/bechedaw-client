import Link from "next/link";
import Logo from "./Logo";

const links = [["Browse Listings", "/listings"], ["About Us", "/about"], ["Contact", "/contact"], ["Terms", "/terms"]];

export default function Footer() {
  return (
    <footer className="mt-20 overflow-hidden">
      <div className="awning rotate-180" />
      <div className="bg-brand pt-12 text-white">
        <div className="wrap grid gap-10 text-sm md:grid-cols-3">
          <div><Logo /><p className="mt-3 text-white/75">Old favourites looking for their next home.</p></div>
          <div className="grid grid-cols-2 gap-3">{links.map(([n, h]) => <Link key={h} href={h} className="hover:text-accent">{n} →</Link>)}</div>
          <div>
            <p>support@bechedaw.com</p>
            <a href="https://x.com" aria-label="X" className="my-2 inline-block text-xl">𝕏</a>
            <div className="flex gap-2"><input type="email" aria-label="Newsletter email" placeholder="Your email" className="min-w-0 flex-1 bg-paper px-3 py-2 text-ink" /><button className="bg-brick px-4 font-bold">Subscribe</button></div>
          </div>
        </div>
        <p aria-hidden="true" className="mt-8 text-center leading-none text-paper" style={{ fontFamily: "Anton, sans-serif", fontSize: "20vw" }}>BECHEDAW</p>
        <p className="bg-brick py-3 pb-20 text-center text-xs">© 2026 Bechedaw.com</p>
      </div>
    </footer>
  );
}
