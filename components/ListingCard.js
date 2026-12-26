import Link from "next/link";

export default function ListingCard({ item, category }) {
  return (
    <article className="card">
      <img src={item.images?.[0]} alt={item.title} className="card-img" />
      <div className="card-body">
        <p className="text-xs font-bold uppercase tracking-widest text-teal">{category} · {item.location}</p>
        <h3 className="line-clamp-2 text-xl font-extrabold">{item.title}</h3>
        <p className="line-clamp-2 text-sm opacity-70">{item.description}</p>
        <p className="text-xs font-bold capitalize text-brick">{item.status === "sold" ? "Sold" : item.condition}{item.usedFor && ` · used ${item.usedFor}`}</p>
        <div className="mt-auto flex items-center justify-between border-t-2 border-dashed border-brand/30 pt-3">
          <span className="tag">৳{Number(item.price).toLocaleString()}</span>
          <Link href={`/listings/${item._id}`} className="text-sm font-bold text-brand underline">View Details</Link>
        </div>
      </div>
    </article>
  );
}
