import Link from "next/link";
import Logo from "./Logo";
import UserMenu from "./UserMenu";

const links = [["Home", "/"], ["Browse Listings", "/listings"], ["Categories", "/categories"], ["About Us", "/about"], ["Contact", "/contact"]];

export default function Navbar() {
  const items = links.map(([name, href]) => <Link key={href} href={href}>{name}</Link>);
  return (
    <header className="border-b border-black/10 bg-white">
      <nav className="wrap flex flex-wrap items-center gap-4 py-3">
        <Logo />
        <div className="hidden gap-4 text-sm lg:flex">{items}</div>
        <form action="/listings" className="ml-auto">
          <input name="search" placeholder="Search" className="w-36 rounded border border-black/20 px-3 py-2 text-sm" />
        </form>
        <details className="lg:hidden">
          <summary className="cursor-pointer list-none text-xl" aria-label="Menu">☰</summary>
          <div className="mt-2 flex flex-col gap-3 text-sm">{items}</div>
        </details>
        <UserMenu />
      </nav>
    </header>
  );
}