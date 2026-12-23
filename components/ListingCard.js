import Link from "next/link";
import Image from "next/image";

export default function ListingCard({ item, category }) {
  return (
    <article className="card">
      {item.images?.[0] && (
        <Image
          src={item.images[0]}
          alt={item.title}
          width={600}
          height={400}
          className="card-img"
        />
      )}
      <div className="card-body">
        <span className="tag">৳{Number(item.price).toLocaleString()}</span>
        <h3 className="font-bold">{item.title}</h3>
        <p className="line-clamp-2 text-sm opacity-70">{item.description}</p>
        <p className="text-xs opacity-60">{category} · {item.condition} · {item.location}</p>
        <Link href={`/listings/${item._id}`} className="mt-auto font-semibold text-brand underline">View Details</Link>
      </div>
    </article>
  );
}