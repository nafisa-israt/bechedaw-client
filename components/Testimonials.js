import { getData } from "@/lib/api";

export default async function Testimonials() {
  const list = await getData("/api/extra/testimonials").catch(() => []);
  if (!list.length) return null;
  return (
    <section className="wrap section">
      <h2 className="title">What buyers say</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {list.map((t) => <figure key={t._id} className="rounded-xl border bg-white p-5"><p>{"★".repeat(t.rating)}</p><blockquote className="my-2">{t.comment}</blockquote><figcaption className="text-sm font-bold">{t.name}</figcaption></figure>)}
      </div>
    </section>
  );
}