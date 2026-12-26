"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const scenes = [["Used by you", "You enjoy it first.", "#cfe8d2"], ["Listed on Bechedaw", "You no longer need it, so you post it.", "#ffffff"], ["Loved again", "Someone nearby takes it home.", "#ffd6c2"]];

export default function Handover({ item }) {
  const [step, setStep] = useState(0);
  const still = useReducedMotion();
  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => setStep((step + 1) % 3), 3000);
    return () => clearTimeout(t);
  }, [step, still]);
  const [name, text, color] = scenes[step];
  return (
    <div className="relative mx-auto w-full max-w-md">
      <motion.div animate={{ backgroundColor: color }} className="rounded-[32px] border-2 border-ink p-5 text-ink shadow-[10px_10px_0_#191714]">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
          <AnimatePresence mode="popLayout">
            <motion.img key={step} src={item?.images?.[0] || "/items/table.jpg"} alt={item?.title || "Pre-owned item"} initial={{ x: "100%", rotate: 8 }} animate={{ x: 0, rotate: 0 }} exit={{ x: "-100%", rotate: -8 }} transition={{ type: "spring", stiffness: 80, damping: 16 }} className="h-full w-full object-cover" />
          </AnimatePresence>
          {step > 0 && <motion.span key={name} initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1, rotate: -8 }} className="absolute left-4 top-4 rounded-lg border-4 border-brick bg-white px-3 font-extrabold text-brick">{step === 1 ? "FOR SALE" : "SOLD"}</motion.span>}
        </div>
        <p className="mt-4 text-2xl font-extrabold">{name}</p>
        <p className="text-sm">{text}</p>
        <div className="mt-3 flex gap-2">{scenes.map((s, i) => <button key={s[0]} aria-label={s[0]} onClick={() => setStep(i)} className={`h-2 flex-1 rounded-full ${i <= step ? "bg-ink" : "bg-ink/20"}`} />)}</div>
      </motion.div>
    </div>
  );
}
