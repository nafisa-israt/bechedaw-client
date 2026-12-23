"use client";
import { motion } from "motion/react";

export default function Reveal({ children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto max-w-6xl px-4 py-12"
    >
      {children}
    </motion.section>
  );
}