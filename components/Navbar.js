"use client";
import Link from "next/link";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["Browse Listings", "/listings"],
  ["Categories", "/categories"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-black/10 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-3">
        <Link href="/" className="text-2xl font-bold text-brand">Bechedaw.com</Link>
        <button className="ml-auto lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>☰</button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center`}>
          {links.map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="text-sm hover:text-brand">{name}</Link>
          ))}
          <form action="/listings" className="lg:ml-auto">
            <input name="search" placeholder="Search products" className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm" />
          </form>
          <Link href="/login" className="text-sm font-medium">Login</Link>
          <Link href="/register" className="rounded-lg bg-brand px-4 py-2 text-center text-sm text-white">Register</Link>
        </div>
      </nav>
    </header>
  );
}