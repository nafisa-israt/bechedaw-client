import Link from "next/link";
import Image from "next/image";
import { getData } from "@/lib/api";

export default async function Page({ params }) {
  const { id } = await params;
  const item = await getData(`/api/listings/${id}`);
  return (
    <div className="wrap grid gap-8 py-10 md:grid-cols-2">
      <Image src={item.images[0]} alt={item.title} width={800} height={600} className="card-img rounded" />
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{item.title}</h1>
        <p className="tag inline-block">৳{item.price.toLocaleString()}</p>
        <p className="text-sm opacity-60">{item.condition} · {item.location}</p>
        <p>{item.description}</p>
        <Link href={`/checkout/${id}`} className="btn btn-fill">Buy Now</Link>
      </div>
    </div>
  );
}