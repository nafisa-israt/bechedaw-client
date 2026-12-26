import Link from "next/link";

export default function Rail({ items }) {
  if (!items.length) return null;
  return (
    <section className="py-14">
      <h2 className="title wrap">Fresh on the rail</h2>
      <div className="overflow-x-auto px-5 pb-6">
        <div className="relative mx-auto flex w-max gap-6 px-4">
          <div className="absolute inset-x-0 top-0 h-3 rounded-full border-2 border-ink bg-white" />
          {items.map((item, i) => (
            <Link key={item._id} href={`/listings/${item._id}`} className="sway relative w-44 pt-2" style={{ animationDelay: `-${i * 0.7}s` }}>
              <span className="mx-auto block h-10 w-0.5 bg-ink" />
              <div className="rounded-2xl border-2 border-ink bg-white p-2 transition hover:scale-110">
                <img src={item.images[0]} alt={item.title} className="aspect-[3/4] w-full rounded-xl object-cover" />
                <p className="mt-2 line-clamp-1 text-sm font-bold">{item.title}</p>
                <span className="tag inline-block">৳{item.price.toLocaleString()}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
