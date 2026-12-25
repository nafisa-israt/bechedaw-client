import Link from "next/link";

const points = [["The problem", "Buy and sell groups on social media have unknown sellers, lost posts and risky payments."], ["Our solution", "Approved sellers, reviewed listings and online payment in one searchable place."], ["Our goal", "Help good items get used again and help people save money."]];

export default function Page() {
  return (
    <>
      <div className="bg-brand px-4 py-16 text-center text-white">
        <h1 className="text-4xl font-extrabold">About Bechedaw.com</h1>
        <p className="mt-3 text-white/80">A safer place to buy and sell pre-owned goods.</p>
      </div>
      <div className="wrap pb-20 pt-12 text-center">
        <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {points.map(([title, text]) => (
            <div key={title} className="rounded-2xl border-t-4 border-accent bg-white p-6 shadow-sm">
              <h2 className="mb-2 text-lg font-bold">{title}</h2>
              <p className="text-sm opacity-70">{text}</p>
            </div>
          ))}
        </div>
        <Link href="/listings" className="btn btn-fill">Explore Listings</Link>
      </div>
    </>
  );
}