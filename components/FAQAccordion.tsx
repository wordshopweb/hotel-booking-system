"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/data";

export default function FAQAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        return (
          <div key={faq.question} className="overflow-hidden rounded-[2rem] border border-slate-800/90 bg-slate-950/90 shadow-xl shadow-slate-950/10">
            <button
              type="button"
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              onClick={() => setOpenIndex(open ? null : index)}
            >
              <span className="text-lg font-semibold text-white">{faq.question}</span>
              <span className="text-2xl text-sky-300">{open ? "−" : "+"}</span>
            </button>
            <div className={`${open ? "max-h-96" : "max-h-0"} overflow-hidden px-6 transition-all duration-300`}>
              <p className="pb-6 text-slate-400 leading-7">{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
