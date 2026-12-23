import Link from "next/link";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <path d="M4 7a3 3 0 0 1 3-3h12l13 13a3 3 0 0 1 0 4L21 32a3 3 0 0 1-4 0L4 19Z" fill="#f2a93b" />
        <circle cx="11" cy="11" r="3" fill="#0f4c3a" />
        <path d="M15 17h5a3 3 0 0 1 0 6h-5Zm0 0v-3" stroke="#0f4c3a" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      </svg>
      <span className={`text-2xl font-bold ${light ? "text-white" : "text-brand"}`}>
        Bechedaw.com
      </span>
    </Link>
  );
}