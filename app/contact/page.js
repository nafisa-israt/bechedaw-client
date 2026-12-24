const field = "w-full rounded-lg border border-black/15 bg-white px-3 py-2.5";

export default function Page() {
  return (
    <div className="wrap grid gap-8 py-12 md:grid-cols-2">
      <div className="rounded-3xl bg-brand p-8 text-white">
        <h1 className="text-4xl font-extrabold">Contact Us</h1>
        <p className="mt-4 text-white/80">Questions about buying, selling or payments? Write to us.</p>
        <p className="mt-6">✉ support@bechedaw.com</p>
        <p>📍 Dhaka, Bangladesh</p>
      </div>
      <form action="mailto:support@bechedaw.com" method="post" encType="text/plain" className="space-y-3 rounded-3xl border border-black/10 bg-white p-8">
        <input name="name" required placeholder="Your name" className={field} />
        <input name="email" type="email" required placeholder="Your email" className={field} />
        <textarea name="message" required rows={5} placeholder="Message" className={field} />
        <button className="btn btn-fill">Send by email</button>
      </form>
    </div>
  );
}