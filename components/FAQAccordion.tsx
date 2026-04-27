"use client";

import { useState } from "react";

export default function FAQAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div key={faq.q} className="rounded-2xl border border-slate-200 bg-white">
          <button className="w-full p-4 text-left font-semibold text-navy" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            {faq.q}
          </button>
          {open === i ? <p className="px-4 pb-4 text-slate">{faq.a}</p> : null}
        </div>
      ))}
    </div>
  );
}
