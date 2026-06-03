"use client";

import React from "react";
import { ADVANTAGES } from "@/data/products";
import { Truck, ShieldCheck, CreditCard, Activity, RefreshCw, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

const IconMap: { [key: string]: React.ElementType } = {
  Truck, ShieldCheck, CreditCard, Activity, RefreshCw, MessageSquare,
};

export const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-secondary/20 relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[2px] bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
      <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center space-y-2 mb-14">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Trust & Quality</span>
          <h2 className="font-space font-bold text-2xl sm:text-4xl text-foreground uppercase tracking-wide">
            Why Shop With <span className="text-neon-gradient">MobileHub?</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            A premium seamless experience with features that matter to tech enthusiasts.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {ADVANTAGES.map((adv) => {
            const IconComponent = IconMap[adv.icon] || ShieldCheck;
            return (
              <motion.div
                key={adv.title}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } } }}
                whileHover={{ y: -5 }}
                className="group bg-card border border-border rounded-2xl p-6 sm:p-7 flex items-start gap-4 hover:border-primary/25 hover:shadow-[0_8px_30px_rgba(0,240,255,0.06)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="w-11 h-11 rounded-xl bg-secondary border border-border text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-gradient-to-tr group-hover:from-cyan-400 group-hover:to-primary group-hover:text-background group-hover:border-transparent transition-all duration-300">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-space font-bold text-sm text-foreground group-hover:text-primary transition-colors duration-200">
                    {adv.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
