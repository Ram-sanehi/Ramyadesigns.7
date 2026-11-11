"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export const SHOP_BESPOKE_FAQS = [
  {
    q: "How long does delivery take?",
    a: "Standard sizes ship within 3 to 5 business days, while custom made-to-order dresses take 7 to 10 days to handcraft and deliver with free express delivery across India.",
  },
  {
    q: "What is your return policy for made-to-order items?",
    a: "Made-to-order dresses are non-refundable as they are custom-stitched to your specifications, but we provide 1 complimentary alteration within 7 days with doorstep pickup.",
  },
  {
    q: "How can I get sizing help?",
    a: "You can select standard sizes XS–XXL or share your bust, waist, and hip measurements directly with us on WhatsApp—our studio tailors will guide you to your perfect fit.",
  },
  {
    q: "How do I pay for my order (UPI, cards, NetBanking)?",
    a: "We accept all major UPI apps (Google Pay, PhonePe, Paytm), credit/debit cards (Visa, Mastercard, RuPay), and NetBanking through our secure Razorpay gateway.",
  },
];

interface ShopBespokeFaqProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export const ShopBespokeFaq: React.FC<ShopBespokeFaqProps> = ({
  title = "Frequently Asked Questions",
  subtitle = "Clear, quick answers about orders, delivery, sizing, and payments.",
  className = "",
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={`pt-12 pb-6 ${className}`} aria-label="Frequently Asked Questions">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 text-rose-700 font-sans text-[11px] font-semibold uppercase tracking-widest bg-tulip-100/90 px-3 py-1 rounded-full border border-tulip-200 mb-2.5">
            <HelpCircle className="w-3.5 h-3.5 text-rose-600" />
            <span>Helpful Answers</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-normal tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="font-sans text-xs sm:text-sm text-charcoal-700 mt-1.5 font-normal">
              {subtitle}
            </p>
          )}
        </div>

        <div className="space-y-3">
          {SHOP_BESPOKE_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-tulip-200/90 shadow-2xs hover:shadow-soft transition-all overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg text-charcoal-900 hover:text-rose-700 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-rose-600 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-1 font-sans text-xs sm:text-sm text-charcoal-700 leading-relaxed border-t border-tulip-100 font-normal">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
