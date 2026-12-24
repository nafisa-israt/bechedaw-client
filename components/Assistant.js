"use client";
import Link from "next/link";
import { useState } from "react";
import { API } from "@/lib/api";

const quick = [
  [/^(hi|hello|hey|হাই|হ্যালো)[\s!.]*$/i, "হ্যালো! কী খুঁজছেন? বাজেট আর এলাকা লিখুন।"],
  [/^(how (do i|to) pay|payment|পেমেন্ট কিভাবে করব)[\s?।]*$/i, "পণ্যের page-এ Buy Now চাপুন, ঠিকানা দিন, তারপর Stripe-এ পেমেন্ট করুন।"],
  [/^(how (do i|to) sell|become (a )?seller|কিভাবে বিক্রি করব)[\s?।]*$/i, "Seller হিসেবে register করুন বা Become Seller-এ আবেদন করুন। Admin অনুমোদন দিলে পণ্য যোগ করতে পারবেন।"],
];

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const message = new FormData(form).get("message").trim();
    if (!message) return;
    form.reset();
    setChat((c) => [...c, { mine: true, reply: message }]);

    const ready = quick.find(([pattern]) => pattern.test(message));
    if (ready) return setChat((c) => [...c, { reply: ready[1] }]);

    setLoading(true);
    try {
      const res = await fetch(`${API}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json().catch(() => ({}));
      const reply = res.ok ? data.reply : `${data.message || "Server error"} (${res.status})`;
      setChat((c) => [...c, { reply, items: data.items }]);
    } catch {
      setChat((c) => [...c, { reply: "Cannot reach the server. Please try again." }]);
    }
    setLoading(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open && (
        <div className="glow mb-3 flex h-96 w-[85vw] max-w-sm flex-col rounded-xl bg-white p-3 text-ink">
          <p className="border-b pb-2 font-bold text-brand">Bechedaw Assistant</p>
          <div className="flex-1 space-y-2 overflow-y-auto py-2 text-sm">
            {chat.length === 0 && <p>Try: used phone under 35000 in Dhaka</p>}
            {chat.map((m, i) => (
              <div key={i} className={`break-words rounded-lg p-2 ${m.mine ? "ml-8 bg-brand text-white" : "mr-8 bg-paper"}`}>
                {m.reply}
                {m.items?.map((x) => (
                  <Link key={x._id} href={`/listings/${x._id}`} className="mt-1 block underline">{x.title} · ৳{x.price}</Link>
                ))}
              </div>
            ))}
            {loading && <p className="animate-pulse">✦ খুঁজছি...</p>}
          </div>
          <form onSubmit={send} className="flex gap-2">
            <input name="message" maxLength={500} placeholder="Ask anything" className="min-w-0 flex-1 rounded border px-2 py-2 text-sm" />
            <button disabled={loading} className="rounded bg-brand px-3 text-white disabled:opacity-60">Send</button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="glow ml-auto block rounded-full bg-ink px-5 py-3 font-semibold text-white">✦ Ask AI</button>
    </div>
  );
}