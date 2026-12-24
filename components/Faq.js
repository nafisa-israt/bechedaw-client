import Link from "next/link";

const faqs = [
  ["Are the products second-hand?", "Yes. Each product page shows its condition, how long it was used and the price."],
  ["How do I buy something?", "Open a product, click Buy Now, add your address and pay online."],
  ["How can I sell?", "Register as a seller or apply from Become Seller. You can post after admin approval."],
  ["How do I know a seller is genuine?", "An admin approves every seller, and buyers leave reviews after delivery."],
  ["What if the item is already sold?", "If two people pay for the same item, the second payment is refunded."],
];

export default function Faq() {
  return (
    <section className="mb-20 bg-brand py-16 text-white">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="tag inline-block text-ink">Help</p>
          <h2 className="mt-4 text-4xl font-extrabold">Common Questions</h2>
          <p className="mb-6 mt-3 text-white/75">Quick answers before you buy or sell.</p>
          <Link href="/contact" className="btn btn-fill">Ask us</Link>
        </div>
        <div className="space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-2xl bg-white p-5 text-ink">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {q}
                <span className="rounded-full bg-accent px-3 py-1 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm opacity-70">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}