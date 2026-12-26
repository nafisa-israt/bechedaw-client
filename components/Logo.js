import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
        <circle cx="21" cy="21" r="21" fill="#c23b22" />
        <path d="M11 19a10 10 0 0 1 18-4m2 8a10 10 0 0 1-18 4" stroke="#f3e6cf" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M30 8v8h-8M12 34v-8h8" stroke="#f2b84b" strokeWidth="3" fill="none" />
      </svg>
      <span className="text-2xl tracking-wide" style={{ fontFamily: "Anton, sans-serif" }}>BECHE<span className="text-accent">DAW</span></span>
    </Link>
  );
}
