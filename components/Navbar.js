"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import UserMenu from "./UserMenu";

const links = [["Home", "/"], ["Browse Listings", "/listings"], ["Categories", "/categories"], ["About Us", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const path = usePathname();
  const items = links.map(([name, href]) => {
    const active = href === "/" ? path === "/" : path.startsWith(href);
    return (
      <Link key={href} href={href} className={`whitespace-nowrap rounded-full px-4 py-2 transition ${active ? "bg-brand text-white shadow" : "hover:bg-accent/25"}`}>{name}</Link>
    );
  });
  return (
    <header className="sticky top-0 z-40 border-b-4 border-accent bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Logo />
        <div className="hidden gap-1 rounded-full border border-black/10 bg-paper p-1 text-sm font-semibold lg:flex">{items}</div>
        <div className="flex items-center gap-3">
          <details className="relative lg:hidden">
            <summary className="cursor-pointer list-none text-2xl" aria-label="Menu">☰</summary>
            <div className="absolute right-0 mt-2 flex w-52 flex-col gap-1 rounded-2xl border bg-white p-3 text-sm font-semibold shadow-xl">{items}</div>
          </details>
          <UserMenu />
        </div>
      </nav>
    </header>
  );
}