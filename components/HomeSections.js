"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Smartphone, Sofa, Car, BookOpen, Shirt, WashingMachine, Package, UserPlus, Search, CreditCard, PackageCheck, ShieldCheck, ClipboardCheck, Lock, Star, Sparkles, ArrowRight } from "lucide-react";

const icons = { Electronics: Smartphone, Furniture: Sofa, Vehicles: Car, Books: BookOpen, Fashion: Shirt, "Home Appliances": WashingMachine };
const steps = [[UserPlus, "Create account", "Join as a buyer or seller."], [Search, "List or browse", "Post an item or find one."], [CreditCard, "Pay securely", "Complete your payment online."], [PackageCheck, "Receive and review", "Get your item and rate the seller."]];
const reasons = [
  [ShieldCheck, "Verified Sellers", "Every seller is approved by an admin.", "md:col-span-2 bg-brand text-white"],
  [ClipboardCheck, "Moderated Listings", "Posts are checked before going live.", "bg-white"],
  [Lock, "Secure Payments", "Verified on our server.", "bg-white"],
  [Star, "Community Reviews", "Only real buyers can review.", "bg-white"],
  [Sparkles, "AI Shopping Assistant", "Describe what you need and get matches.", "bg-accent"],
];
const appear = (i) => ({ initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: i * 0.08 } });
const title = "mb-8 text-center text-3xl font-extrabold";

export default function HomeSections({ categories }) {
  return (
    <>
      <section className="wrap py-16">
        <h2 className={title}>Popular Categories</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((c, i) => {
            const Icon = icons[c.name] || Package;
            return (
              <motion.div key={c._id} {...appear(i)}>
                <Link href={`/listings?category=${c._id}`} className="group flex h-full flex-col gap-4 rounded-2xl border border-black/10 bg-white p-6 transition hover:-translate-y-1 hover:bg-brand hover:text-white hover:shadow-xl">
                  <span className="w-fit rounded-xl bg-accent/20 p-3 text-brand group-hover:bg-accent group-hover:text-ink"><Icon size={28} /></span>
                  <span className="flex items-center justify-between font-bold">{c.name}<ArrowRight size={18} /></span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <div className="wrap">
          <h2 className={title}>How Bechedaw.com Works</h2>
          <div className="grid gap-5 md:grid-cols-4">
            {steps.map(([Icon, name, text], i) => (
              <motion.div key={name} {...appear(i)} className="relative rounded-2xl border border-white/15 bg-white/5 p-6">
                <span className="absolute right-4 top-2 text-6xl font-extrabold text-white/10">{i + 1}</span>
                <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-ink"><Icon /></span>
                <h3 className="font-bold">{name}</h3>
                <p className="mt-2 text-sm text-white/65">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <h2 className={title}>Why Choose Bechedaw.com?</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {reasons.map(([Icon, name, text, style], i) => (
            <motion.div key={name} {...appear(i)} className={`rounded-2xl border border-black/10 p-7 shadow-sm ${style}`}>
              <Icon size={32} />
              <h3 className="mt-4 text-lg font-bold">{name}</h3>
              <p className="mt-1 text-sm opacity-75">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}