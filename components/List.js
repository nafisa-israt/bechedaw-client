"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { sendData } from "@/lib/api";

export default function List({ title, path }) {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { sendData(path, "GET").then(setList).catch((e) => setError(e.message)); }, [path]);
  if (error) return <p className="p-6">{error}</p>;
  if (!list) return <p className="p-6">Loading...</p>;
  return (
    <div className="space-y-3 p-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      {list.length === 0 && <p>Nothing here yet.</p>}
      {list.map((x) => <div key={x._id} className="rounded border bg-white p-4">{x.href ? <Link href={x.href} className="underline">{x.text}</Link> : x.text}</div>)}
    </div>
  );
}