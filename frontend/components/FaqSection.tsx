"use client";

import { useState } from "react";
import { ChevronDownIcon } from "./Icons";

const faqs = [
  {
    q: "How is StayFix better than reporting complaints on WhatsApp?",
    a: "WhatsApp messages get buried under daily chatter, making it hard to confirm whether a repair was seen or completed. StayFix stores every complaint in a structured database with a unique ID and clear status badge so residents and operators share one source of truth.",
  },
  {
    q: "What complaint statuses does StayFix support?",
    a: "Every complaint moves through three clear states: Open (newly submitted), In Progress (being handled by maintenance staff), and Resolved (repair completed).",
  },
  {
    q: "What information is required to submit a complaint?",
    a: "Residents provide their name, room number, complaint category (such as Plumbing, Electrical, Wi-Fi, Furniture, or Housekeeping), and a short description of the problem.",
  },
  {
    q: "Can StayFix be navigated completely with a keyboard?",
    a: "Yes. Every link, button, form input, filter tab, and accordion control follows a logical Tab order with visible focus rings and zero keyboard traps.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 bg-[#faf9f6] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
          >
            Common questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Quick answers about how residents and operators use StayFix.
          </p>
        </div>

        <div className="mt-12 divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.q}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-stone-50"
                >
                  <span className="text-base font-semibold text-slate-900">
                    {item.q}
                  </span>
                  <ChevronDownIcon
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-blue-700" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 pr-12 text-sm leading-relaxed text-slate-600"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
