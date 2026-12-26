import Link from "next/link";
import { Abril_Fatface } from "next/font/google";
import Logo from "./Logo";

const display = Abril_Fatface({ subsets: ["latin"], weight: "400" });
const links = [["Browse Listings", "/listings"], ["About Us", "/about"], ["Contact", "/contact"], ["Terms", "/terms"]];
const colors = ["#c23b22", "#0f8b8d", "#c2497a", "#d99a1e"];

export default function Footer() {
  return (
    <footer className="mt-20 overflow-hidden">
      <style>{`
        .hang { transform-origin: top center; animation: hang 3.2s ease-in-out infinite alternate; }
        .hang:hover { animation-play-state: paused; translate: 0 10px; }
        @keyframes hang { from { transform: rotate(6deg) } to { transform: rotate(-6deg) } }
      `}</style>
      <div className="awning rotate-180" />
      <div className="bg-brand pt-12 text-white">
        <div className="wrap grid gap-10 text-sm md:grid-cols-3">
          <div><Logo /><p className="mt-3 text-white/75">Old favourites looking for their next home.</p></div>
          <div className="grid grid-cols-2 gap-3">
            {links.map(([name, href]) => <Link key={href} href={href} className="hover:text-accent">{name} →</Link>)}
          </div>
          <div>
            <p>support@bechedaw.com</p>
            <a href="https://x.com" aria-label="X" className="my-2 inline-block text-xl">𝕏</a>
            <div className="flex gap-2">
              <input type="email" aria-label="Newsletter email" placeholder="Your email" className="min-w-0 flex-1 bg-paper px-3 py-2 text-ink" />
              <button className="bg-brick px-4 font-bold">Subscribe</button>
            </div>
          </div>
        </div>

        <div aria-label="Bechedaw" role="img" className="relative mx-auto mt-12 flex max-w-4xl justify-center gap-1 px-3 pb-10 md:gap-3">
          <div className="absolute inset-x-0 top-0 border-t-2 border-paper/60" />
          {[..."BECHEDAW"].map((letter, i) => (
            <span key={i} aria-hidden="true" className="hang flex min-w-0 flex-1 flex-col items-center" style={{ animationDelay: `-${i * 0.4}s` }}>
              <span className="h-6 w-0.5 bg-paper/60" />
              <span className={`${display.className} w-full rounded-b-full rounded-t-md pb-4 pt-2 text-center text-3xl md:text-6xl`} style={{ background: colors[i % 4] }}>
                {letter}
              </span>
            </span>
          ))}
        </div>

        <p className="bg-brick py-3 pb-20 text-center text-xs">© 2026 Bechedaw.com</p>
      </div>
    </footer>
  );
}