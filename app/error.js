"use client";
import Link from "next/link";

export default function ErrorPage({ reset }) {
  return (
    <div className="page text-center">
      <h1>Something went wrong</h1>
      <p className="mb-6">We could not load this page. Please try again.</p>
      <button onClick={() => reset()} className="btn mr-2">Try again</button>
      <Link href="/" className="btn">Home</Link>
    </div>
  );
}