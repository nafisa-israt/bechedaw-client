"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const captions = ["A truck brings clothes to the shop", "Nila picks a shirt and wears it", "Later she lists it on Bechedaw", "Tania wears it next"];
const shirt = [{ x: 300, y: 150 }, { x: 150, y: 222 }, { x: 150, y: 222 }, { x: 450, y: 222 }];

function Person({ x, hair }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-20 290L-24 385H-8L0 315L8 385H24L20 290Z" fill="#1f3a5f" />
      <rect x="-24" y="222" width="48" height="76" rx="12" fill="#fffaf0" />
      <circle cy="190" r="27" fill="#c98a62" />
      <path d="M-29 196Q-34 150 0 158Q36 152 29 205Q24 176 0 176Q-22 178 -29 196Z" fill={hair} />
      <path d="M-9 200Q0 208 9 200" stroke="#2a1a16" strokeWidth="3" fill="none" />
    </g>
  );
}

export default function Handover() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setStep((step + 1) % 4), 3200);
    return () => clearTimeout(t);
  }, [step]);
  return (
    <div>
      <svg viewBox="0 0 600 420" role="img" aria-label={captions[step]} className="w-full overflow-hidden rounded-t-[200px] bg-[#f6c9a8]">
        <rect y="385" width="600" height="35" fill="#8a4b32" />
        <path d="M190 120H410M205 120V385M395 120V385" stroke="#2a1a16" strokeWidth="6" fill="none" />
        {[["#0f8b8d", 235], ["#c2497a", 365]].map(([c, x]) => <path key={x} transform={`translate(${x} 124) scale(.8)`} d="M-22 0L-45 14L-36 34L-26 28V80H26V28L36 34L45 14L22 0Q0 14-22 0Z" fill={c} />)}
        <Person x={150} hair="#2a1a16" />
        <Person x={450} hair="#6b2f1f" />
        <motion.g initial={false} animate={shirt[step]} transition={{ type: "spring", stiffness: 45, damping: 12 }}>
          <path d="M-22 0L-45 14L-36 34L-26 28V80H26V28L36 34L45 14L22 0Q0 14-22 0Z" fill="#c23b22" stroke="#2a1a16" strokeWidth="2" />
          {step === 2 && <g><path d="M30 40L80 40L80 68L30 68L18 54Z" fill="#f2b84b" /><text x="52" y="59" fontSize="13" fontWeight="bold" textAnchor="middle">SELL</text></g>}
        </motion.g>
        <motion.g initial={{ x: -320 }} animate={{ x: step === 0 ? 40 : 720 }} transition={{ duration: step === 0 ? 1.4 : 1, ease: "easeInOut" }}>
          <rect y="265" width="180" height="100" rx="8" fill="#0f8b8d" />
          <path d="M180 295H228L256 332V365H180Z" fill="#c23b22" />
          <text x="90" y="323" textAnchor="middle" fill="#fffaf0" fontSize="22" fontWeight="bold">BECHEDAW</text>
          {[45, 215].map((x) => <circle key={x} cx={x} cy="368" r="20" fill="#2a1a16" stroke="#fffaf0" strokeWidth="7" />)}
        </motion.g>
      </svg>
      <p aria-live="polite" className="bg-ink px-4 py-3 text-center font-bold text-paper">{step + 1}. {captions[step]}</p>
    </div>
  );
}
