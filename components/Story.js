"use client";
import { motion } from "motion/react";
import { CreditCard, House, PackageOpen, Search } from "lucide-react";
import { useEffect, useState } from "react";

const steps = [
  [PackageOpen, "Create your account", "Rafi has a study table he no longer needs. He joins as a seller."],
  [Search, "List or browse", "An admin checks his listing. Mitu finds it while searching."],
  [CreditCard, "Pay securely", "Mitu pays online and the server verifies the payment."],
  [House, "Receive and review", "The table reaches its new home. Mitu rates Rafi."],
];

export default function Story() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setActive((active + 1) % steps.length), 3500);
    return () => clearTimeout(timer);
  }, [active]);
  const Icon = steps[active][0];

  return (
    <section className="bg-brand py-16 text-white">
      <div className="wrap">
        <h2 className="text-3xl font-bold md:text-4xl">The second life of a study table</h2>
        <p className="mt-2 text-white/70">How Bechedaw.com works, in four steps.</p>
        <div className="relative mt-12 h-20">
          <div className="absolute inset-x-[12.5%] top-10 border-t-2 border-dashed border-white/30" />
          <motion.div className="absolute top-2 z-10 -ml-8 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-ink shadow-xl" initial={false} animate={{ left: `${12.5 + active * 25}%` }} transition={{ type: "spring", stiffness: 60 }}>
            <motion.span key={active} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }}><Icon size={30} /></motion.span>
          </motion.div>
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-4">
          {steps.map(([, name, text], i) => (
            <button key={name} onClick={() => setActive(i)} className={`rounded-2xl p-5 text-left transition ${i === active ? "bg-paper text-ink" : "bg-white/10"}`}>
              <span className={`text-sm font-bold ${i === active ? "text-brick" : "text-accent"}`}>Step {i + 1}</span>
              <p className="mt-1 font-bold">{name}</p>
              <p className="mt-2 text-sm opacity-75">{text}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
