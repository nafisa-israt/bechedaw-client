import Link from "next/link";

export default function ListingCard({ item, category }) {
  return (
    <article className="card">
      <div className="relative">
        <img src={item.images?.[0]} alt={item.title} className="card-img" />
        <span className="absolute left-0 top-0 bg-paper py-1 pr-3 text-xs font-bold capitalize">{item.status === "sold" ? "Sold" : item.condition}</span>
      </div>
      <div className="card-body">
        <p className="text-xs uppercase tracking-wide opacity-60">{category} / {item.location}</p>
        <h3 className="line-clamp-2 text-lg font-bold">{item.title}</h3>
        <p className="line-clamp-2 text-sm opacity-70">{item.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="tag">৳{Number(item.price).toLocaleString()}</span>
          <Link href={`/listings/${item._id}`} className="text-sm font-bold underline">View Details</Link>
        </div>
      </div>
    </article>
  );
}
