import Link from "next/link";
import Receipt from "@/components/Receipt";

export default async function Page({ params, searchParams }) {
  const { result } = await params;
  const { session_id } = await searchParams;
  if (result === "success") return <Receipt sessionId={session_id} />;
  return (
    <div className="page text-center">
      <h1>Payment failed or cancelled.</h1>
      <Link href="/listings" className="btn">Back to listings</Link>
    </div>
  );
}
