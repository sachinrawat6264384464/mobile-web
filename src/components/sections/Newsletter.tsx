"use client";

import React, { useState } from "react";
import { Mail, ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setEmail("");
    }, 1200);
  };

  return (
    <section className="py-16 sm:py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[32px] bg-card border border-border p-8 sm:p-12 lg:p-16 overflow-hidden text-center flex flex-col items-center justify-center">

          {/* Top neon accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

          {/* Ambient blobs */}
          <div className="absolute -top-16 -left-16 w-64 h-64 bg-primary/6 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-accent/6 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Join the Club</span>
              <h2 className="font-space font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground tracking-tight leading-[1.1]">
                Unlock <span className="text-neon-gradient">10% Off</span> Your Next Flagship
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg mx-auto">
                Subscribe for exclusive vouchers, price drop alerts, and first access to new releases.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mx-auto"
                >
                  <div className="relative flex-1 w-full">
                    <Mail className="w-4.5 h-4.5 text-muted-foreground absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isSubmitting}
                      className="w-full pl-10 pr-4 py-3.5 bg-background border border-border rounded-2xl text-sm focus:outline-none focus:border-primary/40 focus:shadow-[0_0_15px_rgba(0,240,255,0.07)] text-foreground placeholder:text-muted-foreground disabled:opacity-50 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-cyan-400 to-primary text-background font-bold rounded-2xl flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.35)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group disabled:opacity-50"
                  >
                    {isSubmitting ? "Joining..." : "Subscribe"}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-500/10 border border-green-500/25 text-green-400 p-4 rounded-2xl flex items-center justify-center gap-2 max-w-sm mx-auto"
                >
                  <Check className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-bold">Welcome! Check your email for your 10% voucher.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
