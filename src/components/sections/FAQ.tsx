"use client";

import React, { useState } from "react";
import { FAQS } from "@/data/products";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const AccordionItem: React.FC<{ question: string; answer: string; isOpen: boolean; onToggle: () => void }> = ({
  question,
  answer,
  isOpen,
  onToggle,
}) => {
  return (
    <div className={`border rounded-2xl overflow-hidden bg-card transition-colors duration-200 ${isOpen ? "border-primary/25" : "border-border"}`}>
      <button
        onClick={onToggle}
        className="w-full p-5 flex items-center justify-between text-left gap-4 font-space font-bold text-sm sm:text-base text-foreground hover:bg-secondary/40 transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-3">
          <MessageCircleQuestion className={`w-4.5 h-4.5 flex-shrink-0 transition-colors duration-200 ${isOpen ? "text-primary" : "text-muted-foreground"}`} />
          {question}
        </span>
        <ChevronDown className={`w-4.5 h-4.5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : ""}`} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="p-5 pt-0 border-t border-border text-sm text-muted-foreground leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center space-y-2 mb-12 sm:mb-14">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Got Questions?</span>
          <h2 className="font-space font-bold text-2xl sm:text-4xl text-foreground uppercase tracking-wider">
            Frequently Asked <span className="text-neon-gradient">Questions</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Everything you need to know about products, delivery, financing, and brand warranties.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <AccordionItem
              key={idx}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIdx === idx}
              onToggle={() => setOpenIdx(openIdx === idx ? null : idx)}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
