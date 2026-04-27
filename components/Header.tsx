"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navLinks, serviceLinks } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-bold text-navy">Prostheti<span className="text-orange">Link</span></Link>
        <nav className="hidden items-center gap-5 md:flex" aria-label="Main navigation">
          {navLinks.map((l) => <Link key={l.href} href={l.href} className="text-sm font-medium text-slate hover:text-navy">{l.label}</Link>)}
          <details className="group relative">
            <summary className="cursor-pointer list-none text-sm font-medium text-slate">Services</summary>
            <div className="absolute right-0 mt-2 w-52 rounded-xl border bg-white p-2 shadow-soft">
              {serviceLinks.map((s) => <Link key={s.href} href={s.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-50">{s.label}</Link>)}
            </div>
          </details>
          <Link href="/network" className="rounded-full bg-orange px-4 py-2 text-sm font-semibold text-white">Find a Specialist</Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle mobile menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
      {open ? (
        <nav className="border-t bg-white px-4 py-3 md:hidden" aria-label="Mobile navigation">
          <div className="grid gap-2">
            {navLinks.map((l) => <Link key={l.href} onClick={() => setOpen(false)} href={l.href} className="rounded px-3 py-2 text-sm hover:bg-slate-50">{l.label}</Link>)}
            {serviceLinks.map((s) => <Link key={s.href} onClick={() => setOpen(false)} href={s.href} className="rounded px-3 py-2 text-sm hover:bg-slate-50">{s.label}</Link>)}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
