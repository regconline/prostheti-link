"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-deep-blue px-8 py-16 text-white md:px-12">
      <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={reduce ? {} : { opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl space-y-5">
        <h1 className="text-4xl font-bold leading-tight md:text-6xl">Mobility is a right, not a privilege.</h1>
        <p className="text-lg text-white/90">ProsthetiLink connects children and adults across South Africa with trusted orthotics and prosthetics specialists, personalised device solutions, and compassionate support at every step.</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/network" className="rounded-full bg-orange px-6 py-3 font-semibold text-white">Find a Specialist</Link>
          <Link href="/services" className="rounded-full border border-white/60 px-6 py-3 font-semibold">Explore Services</Link>
        </div>
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[20px] border-orange/70" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 right-16 h-56 w-56 rounded-full border-[16px] border-white/30" />
    </section>
  );
}
