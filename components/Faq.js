const faqs = [["Are these products second-hand?", "Yes. Each page shows the condition and price."], ["How do I buy?", "Open a product, choose Buy Now, add your address and pay."], ["How can I sell?", "Register as a seller and wait for admin approval."], ["Can two people buy one item?", "Only one can. A second payment is refunded."]];

export default function Faq() {
  return (
    <section className="bg-teal py-16">
      <div className="mx-auto max-w-2xl space-y-3 px-5">
        <h2 className="mb-6 text-center text-4xl font-extrabold text-white">Ask before you buy</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="group">
            <summary className="ml-auto w-fit cursor-pointer list-none rounded-3xl rounded-br-none bg-accent px-5 py-3 font-bold">{q}</summary>
            <p className="mt-2 w-fit rounded-3xl rounded-bl-none bg-white px-5 py-3">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
