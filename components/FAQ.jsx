"use client";

import { useState } from "react";

const FAQS = [
  {
    question: "How do you customize programs for our team?",
    answer:
      "We start with a discovery call to understand your team's current skill level, tools, and business goals, then map an existing track or design a fully custom curriculum around it.",
  },
  {
    question: "What is the typical program duration?",
    answer:
      "Most programs run 6-12 weeks depending on depth and cohort size. Leadership and strategy tracks are shorter (4-6 weeks), while technical upskilling like Data Science or AI can run longer.",
  },
  {
    question: "Do you offer on-site training?",
    answer:
      "Yes. Programs can be delivered fully online, hybrid, or on-site at your office, depending on what works best for your team's schedule and location.",
  },
  {
    question: "How do you measure learning outcomes?",
    answer:
      "Every cohort gets a dashboard tracking attendance, assignment completion, and skill assessments, so your L&D team can report progress to leadership with real data.",
  },
  {
    question: "What's the minimum team size for a custom cohort?",
    answer:
      "We typically recommend a minimum of 10 learners for a dedicated cohort. Smaller teams can join a shared cohort with learners from other partner companies.",
  },
  {
    question: "Can we trial a program before committing?",
    answer:
      "Yes, we offer a pilot session for new enterprise partners so your team can experience the teaching format and content quality before signing on for a full program.",
  },
];

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-black/10">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-foreground">{question}</span>
        <span
          className={`shrink-0 text-brand text-xl leading-none transition-transform ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      {isOpen && (
        <p className="pb-5 text-sm text-muted leading-relaxed pr-8">{answer}</p>
      )}
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  function handleToggle(index) {
    setOpenIndex((current) => (current === index ? -1 : index));
  }

  return (
    <section id="faq" className="section-pad bg-surface">
      <div className="container-page max-w-3xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-muted">
            Can&apos;t find what you&apos;re looking for?{" "}
            <a href="#contact" className="text-brand font-semibold hover:underline">
              Talk to our team
            </a>
            .
          </p>
        </div>

        <div className="mt-10">
          {FAQS.map((faq, index) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}