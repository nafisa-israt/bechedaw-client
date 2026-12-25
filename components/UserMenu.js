"use client";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function UserMenu() {
  const { data, isPending } = authClient.useSession();
  const [broken, setBroken] = useState(false);
  if (isPending) return <span className="h-9 w-9 animate-pulse rounded-full bg-black/10" />;

  if (!data) return (
    <>
      <Link href="/login" className="text-sm font-medium">Login</Link>
      <Link href="/register" className="rounded-lg bg-brand px-4 py-2 text-sm text-white">Register</Link>
    </>
  );

  const { user } = data;
  const base = `/dashboard/${user.role || "user"}`;
  const logout = async () => {
    await authClient.signOut();
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = "/";
  };

  return (
    <details className="relative shrink-0">
      <summary className="cursor-pointer list-none">
        {user.image && !broken ? (
          <img src={user.image} alt="" onError={() => setBroken(true)} className="h-9 w-9 rounded-full object-cover" />
        ) : (
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-bold text-white">{user.name?.[0]?.toUpperCase()}</span>
        )}
      </summary>
      <div className="absolute right-0 z-50 mt-2 flex w-48 flex-col gap-2 rounded-lg border bg-white p-3 text-sm text-ink shadow-lg">
        <p className="font-bold">{user.name}</p>
        <Link href={base}>Dashboard</Link>
        {user.role === "seller" && <Link href="/dashboard/seller/listings">My Listings</Link>}
        {user.role !== "admin" && <Link href={`${base}/orders`}>My Orders</Link>}
        {user.role !== "admin" && <Link href={`${base}/profile`}>Profile Settings</Link>}
        <button onClick={logout} className="text-left text-red-600">Logout</button>
      </div>
    </details>
  );
}