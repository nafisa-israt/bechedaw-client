"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";

const menus = {
  admin: ["", "users", "sellers", "listings", "categories", "orders", "payments", "reviews", "analytics"].map((s) => [s || "overview", `/dashboard/admin${s && `/${s}`}`]),
  user: [["Overview", "/dashboard/user"], ["My Orders", "/dashboard/user/orders"], ["My Reviews", "/dashboard/user/reviews"], ["Wishlist", "/dashboard/user/wishlist"], ["Notifications", "/dashboard/user/notifications"], ["Become Seller", "/dashboard/user/become-seller"], ["Profile", "/dashboard/user/profile"]],
  seller: [["Overview", "/dashboard/seller"], ["My Listings", "/dashboard/seller/listings"], ["Add Listing", "/dashboard/seller/listings/create"], ["My Sales", "/dashboard/seller/sales"], ["My Purchases", "/dashboard/seller/orders"], ["Wishlist", "/dashboard/seller/wishlist"], ["Notifications", "/dashboard/seller/notifications"], ["Profile", "/dashboard/seller/profile"]],
};

export default function Layout({ children }) {
  const { data, isPending } = authClient.useSession();
  const path = usePathname();
  const router = useRouter();
  const role = data?.user.role;

  useEffect(() => {
    if (isPending) return;
    if (!data) router.replace("/login");
    else if (!path.startsWith(`/dashboard/${role}`)) router.replace("/unauthorized");
  }, [isPending, data, path, role, router]);

  if (isPending || !data || !path.startsWith(`/dashboard/${role}`)) return <p className="p-10">Loading...</p>;

  const waiting = role === "seller" && data.user.sellerStatus !== "approved" && !/\/(profile|orders)$/.test(path);

  return (
    <div className="flex min-h-[70vh] flex-col md:flex-row">
      <aside className="bg-ink p-4 text-white md:w-60">
        <p className="mb-4 font-bold">{data.user.name}</p>
        <nav className="flex flex-wrap gap-2 md:flex-col">
          {menus[role]?.map(([name, href]) => (
            <Link key={href} href={href} className={`rounded px-3 py-2 text-sm capitalize ${path === href ? "bg-accent text-ink" : "hover:bg-white/10"}`}>{name}</Link>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        {waiting ? <p className="p-10">Your seller application is {data.user.sellerStatus}. Please wait for admin approval.</p> : children}
      </div>
    </div>
  );
}