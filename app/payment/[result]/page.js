import Link from "next/link";
import Receipt from "@/components/Receipt";

export default async function Page({ params }) {
  const { result } = await params;
  if (result === "success") return <Receipt />;
  return (
    <div className="page text-center">
      <h1>{result === "sold" ? "Item already sold. Your money is being refunded." : "Payment failed."}</h1>
      <Link href="/" className="btn">Go home</Link>
    </div>
  );
}
