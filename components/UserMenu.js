"use client";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function UserMenu() {
  const { data, isPending } = authClient.useSession();
  if (isPending) return null;

  if (!data) {
    return (
      <>
        <Link href="/login" className="text-sm font-medium">Login</Link>
        <Link href="/register" className="rounded bg-brand px-4 py-2 text-sm text-white">Register</Link>
      </>
    );
  }

  const { user } = data;
  const base = `/dashboard/${user.role}`;

  async function logout() {
    await authClient.signOut();
    window.location.href = "/";
  }

  return (
    <details className="relative">
      <summary className="cursor-pointer list-none">
        <img src={user.image} alt={user.name} className="h-9 w-9 rounded-full object-cover" />
      </summary>
      <div className="absolute right-0 z-20 mt-2 flex w-48 flex-col gap-2 rounded border bg-white p-3 text-sm shadow-lg">
        <Link href={base}>Dashboard</Link>
        {user.role === "seller" && <Link href="/dashboard/seller/listings/create">Add Listing</Link>}
        {user.role !== "admin" && <Link href={`${base}/orders`}>My Orders</Link>}
        <button onClick={logout} className="text-left text-red-600">Logout</button>
      </div>
    </details>
  );
}