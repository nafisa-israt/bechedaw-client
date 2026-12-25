export default function Handover({ item }) {
  if (!item) return <div className="aspect-[4/3] border border-dashed border-ink/40 p-8">The first item is waiting to be listed.</div>;
  const saved = item.originalPrice - item.price;
  return (
    <figure>
      <div className="relative overflow-hidden border-b-8 border-ink">
        <div className="hand relative w-1/2 p-2">
          <img src={item.images[0]} alt={item.title} className="aspect-square w-full border border-ink/20 bg-white object-cover" />
          <span className="sold absolute left-4 top-6 border-4 border-brick bg-paper px-3 text-xl font-extrabold text-brick">SOLD</span>
        </div>
      </div>
      <div className="mt-2 flex justify-between text-sm font-bold"><span>Seller’s shelf</span><span>Buyer’s home</span></div>
      <figcaption className="mt-5 flex flex-wrap items-baseline gap-3 border-t border-ink/30 pt-3">
        <span className="line-clamp-2 flex-1">{item.title}</span>
        <b className="text-2xl text-brick">৳{item.price.toLocaleString()}</b>
        {saved > 0 && <span className="text-sm">৳{saved.toLocaleString()} less than new</span>}
      </figcaption>
    </figure>
  );
}
