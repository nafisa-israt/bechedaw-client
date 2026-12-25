import Link from "next/link";

const text = { success: "Payment successful!", failed: "Payment failed.", sold: "Item already sold. Your money is being refunded." };

export default async function Page({ params }) {
  const { result } = await params;
  return (
    <div className="page text-center">
      <h1>{text[result] || text.failed}</h1>
      <Link href="/" className="btn">Go home</Link>
    </div>
  );
}
