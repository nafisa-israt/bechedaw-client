import { getData } from "@/lib/api";
import Image from "next/image";

export default async function Page({ params }) {
  const { id } = await params;
  const item = await getData(`/api/listings/${id}`);

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2">
      <Image src={item.images[0]} alt={item.title} width={1200} height={900} className="w-full rounded-xl object-cover" />
      <div>
        <h1 className="text-3xl font-bold">{item.title}</h1>
        <p className="my-3 text-2xl font-bold text-brand">৳{item.price.toLocaleString()}</p>
        <p className="text-sm text-black/60">{item.condition} · {item.location}</p>
        <p className="mt-4">{item.description}</p>
      </div>
    </div>
  );
}