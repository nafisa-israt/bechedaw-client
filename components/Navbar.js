"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import UserMenu from "./UserMenu";

const links = [["Home", "/"], ["Browse Listings", "/listings"], ["Categories", "/categories"], ["About Us", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const path = usePathname();
  const items = links.map(([name, href]) => <Link key={href} href={href} className={`whitespace-nowrap border-b-4 py-1 transition hover:border-rani ${path === href ? "border-accent" : "border-transparent"}`}>{name}</Link>);
  return (
    <header className="sticky top-0 z-40 bg-brand text-white">
      <nav className="wrap flex items-center gap-7 py-3">
        <Logo />
        <div className="hidden flex-1 justify-center gap-6 text-sm font-semibold lg:flex">{items}</div>
        <div className="ml-auto flex items-center gap-3">
          <UserMenu />
          <details key={path} className="relative lg:hidden">
            <summary className="cursor-pointer list-none text-2xl" aria-label="Menu">☰</summary>
            <div className="absolute right-0 mt-3 flex w-52 flex-col gap-2 bg-brand p-4 text-sm shadow-xl">{items}</div>
          </details>
        </div>
      </nav>
    </header>
  );
}
