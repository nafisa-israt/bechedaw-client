import Link from "next/link";

export default function ListingCard({ item, category }) {
  return (
    <article className="card">
      <div className="relative">
        <img src={item.images?.[0]} alt={item.title} className="card-img" />
        <span className="absolute left-3 top-3 rounded-full bg-paper px-3 py-1 text-xs font-bold capitalize text-brick">{item.condition}</span>
      </div>
      <div className="card-body">
        <p className="text-xs opacity-60">{category} · {item.location}</p>
        <h3 className="line-clamp-1 text-lg font-bold">{item.title}</h3>
        <p className="line-clamp-2 text-sm opacity-65">{item.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="tag">৳{Number(item.price).toLocaleString()}</span>
          <Link href={`/listings/${item._id}`} className="text-sm font-bold text-brand underline">View Details</Link>
        </div>
      </div>
    </article>
  );
}
