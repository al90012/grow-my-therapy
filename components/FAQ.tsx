"use client";

import React, { useState } from "react";
import Container from "./Container";
import Reveal from "./Reveal";

const faqs = [
  {
    question: "Do you offer a free consultation?",
    answer:
      "Yes! I offer a complimentary 15-minute phone consultation to see if we're a good fit and answer any questions you may have.",
  },
  {
    question: "Do you offer online or in-person sessions?",
    answer:
      "I offer both to best suit your lifestyle. I see clients in-person at my private office in Santa Monica, CA, and I also provide secure, HIPAA-compliant video telehealth sessions for clients residing anywhere in California.",
  },
  {
    question: "Do you accept insurance?",
    answer:
      "I am an out-of-network provider, which means I do not bill insurance directly. However, I can provide you with a superbill to submit for potential reimbursement.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "I require 24 hours notice for cancellation. Missed appointments or late cancellations will be charged the full session fee.",
  },
  {
    question: "What can I expect from our first session?",
    answer:
      "Our first meeting is a conversation, not an interrogation. We’ll discuss what brings you to therapy, your history, and your hopes for the future. It’s a low-pressure chance for us to see if we’re a good fit.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-white border-t border-neutral-100">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal variant="fade-in-up">
            <h2 className="mb-12 text-center heading-lg text-primary">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Reveal
                key={index}
                variant="fade-in-up"
                delay={index * 100}
                width="100%"
              >
                <div
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    openIndex === index
                      ? "border-primary/20 bg-secondary/30 shadow-sm"
                      : "border-neutral-100 bg-white hover:border-primary/10"
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="flex w-full items-center justify-between p-6 text-left focus:outline-none"
                    aria-expanded={openIndex === index}
                  >
                    <span className="text-lg font-bold text-primary md:text-xl">
                      {faq.question}
                    </span>
                    <span
                      className={`ml-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/10 transition-transform duration-300 ${
                        openIndex === index ? "bg-primary text-white rotate-180" : "bg-white text-primary"
                      }`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                        />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      openIndex === index
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-6 pb-6 pt-0 text-body text-neutral-600">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
