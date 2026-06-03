"use client";

import React, { useState } from "react";
import { TESTIMONIALS } from "@/data/products";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const Reviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const activeReview = TESTIMONIALS[currentIndex];

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-background relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-[350px] h-[350px] bg-accent/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute right-0 top-0 w-[350px] h-[350px] bg-primary/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10 relative z-10">

        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Social Proof</span>
          <h2 className="font-space font-bold text-2xl sm:text-4xl text-foreground uppercase tracking-wider">
            Loved by <span className="text-neon-gradient">Tech Enthusiasts</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative min-h-[280px] sm:min-h-[240px] flex items-center justify-center">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={{
                enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (dir: number) => ({ x: dir < 0 ? 80 : -80, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="bg-card border border-border p-7 sm:p-10 rounded-3xl relative w-full space-y-6 hover:border-primary/20 transition-colors duration-300 overflow-hidden"
            >
              {/* Top neon line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

              {/* Quote icon */}
              <div className="absolute top-6 left-6 text-primary/6 pointer-events-none">
                <Quote className="w-14 h-14 rotate-180" />
              </div>

              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed italic font-medium">
                &ldquo;{activeReview.text}&rdquo;
              </p>

              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-4 h-4 ${idx < activeReview.rating ? "fill-amber-400 text-amber-400" : "text-border"}`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-primary/25 shadow-[0_0_12px_rgba(0,240,255,0.15)]">
                    <Image
                      src={activeReview.image}
                      alt={activeReview.name}
                      width={44}
                      height={44}
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="font-space font-bold text-sm text-foreground">{activeReview.name}</h4>
                    <p className="text-xs text-muted-foreground">{activeReview.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 hover:text-primary flex items-center justify-center text-muted-foreground transition-all cursor-pointer"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => { setDirection(idx > currentIndex ? 1 : -1); setCurrentIndex(idx); }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx
                    ? "w-6 bg-primary shadow-[0_0_8px_rgba(0,240,255,0.5)]"
                    : "w-1.5 bg-border hover:bg-primary/40"
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 hover:text-primary flex items-center justify-center text-muted-foreground transition-all cursor-pointer"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
};
