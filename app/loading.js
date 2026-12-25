export default function Loading() {
  return <div className="wrap grid-cards animate-pulse py-12">{[1, 2, 3].map((n) => <div key={n} className="card"><div className="card-img" /><div className="mt-3 h-4 w-2/3 bg-ink/10" /></div>)}</div>;
}
