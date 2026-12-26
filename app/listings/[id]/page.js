import Image from "next/image";
import Link from "next/link";
import ProductExtra from "@/components/ProductExtra";
import { getData } from "@/lib/api";

export default async function Page({ params }) {
  const { id } = await params;
  const item = await getData(`/api/listings/${id}`);
  const details = [["Current price", `৳${item.price.toLocaleString()}`], ["Price when new", item.originalPrice ? `৳${item.originalPrice.toLocaleString()}` : "Not given"], ["Used for", item.usedFor || "Not given"], ["Condition", item.condition], ["Location", item.location]];
  return (
    <div className="wrap grid gap-8 py-10 md:grid-cols-2">
     <Image src={item.images[0]} alt={item.title} width={800} height={600} priority unoptimized className="card-img rounded-xl" />
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{item.title}</h1>
        <div className="rounded-xl border border-black/10 bg-white p-4">
          {details.map(([name, value]) => <p key={name} className="flex justify-between py-2 text-sm"><span className="opacity-60">{name}</span><b>{value}</b></p>)}
        </div>
        <p>{item.description}</p>
        <Link href={`/checkout/${id}`} className="btn btn-fill">Buy Now</Link>
        <ProductExtra id={id} />
      </div>
    </div>
  );
}