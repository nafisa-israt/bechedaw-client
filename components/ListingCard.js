import Link from "next/link";

export default function ListingCard({ item, category }) {
  return (
    <article className="card">
      <div className="relative overflow-hidden">
        <img src={item.images?.[0]} alt={item.title} className="card-img" />
        <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-accent px-3 py-0.5 text-xs font-bold capitalize">{item.status === "sold" ? "Sold" : item.condition}</span>
      </div>
      <div className="card-body">
        <p className="text-xs font-bold uppercase text-brand">{category} · {item.location}</p>
        <h3 className="line-clamp-2 text-xl font-extrabold">{item.title}</h3>
        <p className="line-clamp-2 text-sm opacity-70">{item.description}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="tag">৳{Number(item.price).toLocaleString()}</span>
          <Link href={`/listings/${item._id}`} className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-white">View Details</Link>
        </div>
      </div>
    </article>
  );
}
