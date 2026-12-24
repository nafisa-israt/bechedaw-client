const faqs = [
  ["Are the products second-hand?", "Yes. Each product page shows its condition, how long it was used and the price."],
  ["How do I buy something?", "Open a product, click Buy Now, add your address and pay online."],
  ["How can I sell?", "Register as a seller or apply from Become Seller. You can post after admin approval."],
  ["How do I know a seller is genuine?", "An admin approves every seller, and buyers leave reviews after delivery."],
  ["What if the item is already sold?", "If two people pay for the same item, the second payment is refunded."],
];

export default function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="mb-6 text-center text-3xl font-extrabold">Common Questions</h2>
      {faqs.map(([q, a]) => (
        <details key={q} className="mb-3 rounded-xl border border-black/10 bg-white p-4">
          <summary className="cursor-pointer font-semibold">{q}</summary>
          <p className="mt-2 text-sm opacity-70">{a}</p>
        </details>
      ))}
    </section>
  );
}