"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import UserMenu from "./UserMenu";

const links = [["Home", "/"], ["Browse Listings", "/listings"], ["Categories", "/categories"], ["About Us", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const path = usePathname();
  const items = links.map(([name, href]) => <Link key={href} href={href} className={`whitespace-nowrap border-b-2 py-1 ${path === href ? "border-brick font-bold" : "border-transparent"}`}>{name}</Link>);
  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper">
      <nav className="wrap flex items-center gap-7 py-3">
        <Logo />
        <div className="hidden gap-6 text-sm lg:flex">{items}</div>
        <form action="/listings" className="ml-auto hidden md:block"><input name="search" aria-label="Search" placeholder="Search listings" className="w-48 border-b border-ink bg-transparent py-1 text-sm" /></form>
        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <UserMenu />
          <details key={path} className="relative lg:hidden">
            <summary className="cursor-pointer list-none text-2xl" aria-label="Menu">☰</summary>
            <div className="absolute right-0 mt-3 flex w-52 flex-col gap-2 border border-ink bg-paper p-4 text-sm">{items}</div>
          </details>
        </div>
      </nav>
    </header>
  );
}
