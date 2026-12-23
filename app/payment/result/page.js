import Link from "next/link";

const text = { success: "Payment successful!", failed: "Payment failed.", sold: "Item already sold. Your money is being refunded." };

export default async function Page({ params }) {
  const { result } = await params;
  return (
    <div className="wrap py-20 text-center">
      <h1 className="mb-6 text-2xl font-bold">{text[result] || text.failed}</h1>
      <Link href="/" className="btn">Go home</Link>
    </div>
  );
}