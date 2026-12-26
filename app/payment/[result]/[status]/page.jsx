"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const API = (
  process.env.NEXT_PUBLIC_API_URL || "https://bechedaw-server-et3h.onrender.com"
).replace(/\/(api)?\/?$/, "");

export default function PaymentResult() {
  const { status } = useParams();
  const [result, setResult] = useState("Checking payment...");

  useEffect(() => {
    if (status !== "success") return;

    const sessionId = new URLSearchParams(window.location.search).get("session_id");

    fetch(`${API}/api/orders/verify?session_id=${encodeURIComponent(sessionId || "")}`)
      .then((res) => res.json())
      .then((data) => setResult(data.message))
      .catch(() => setResult("Could not verify payment. Please refresh."));
  }, [status]);

  const message = status === "success" ? result : "Payment was not completed.";

  return (
    <div className="px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">{message}</h1>
      <Link href="/" className="mt-6 inline-block border px-6 py-3">
        Home
      </Link>
    </div>
  );
}