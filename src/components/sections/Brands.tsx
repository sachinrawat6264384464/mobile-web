"use client";

import React from "react";
import { BRANDS } from "@/data/products";
import { motion } from "framer-motion";

export const Brands: React.FC = () => {
  return (
    <section id="brands" className="py-12 sm:py-16 bg-secondary/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center space-y-1.5 mb-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
            Official Partnerships
          </span>
          <h2 className="font-space font-bold text-2xl sm:text-3xl text-foreground uppercase tracking-wider">
            Featured <span className="text-neon-gradient">Brands</span>
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3"
        >
          {BRANDS.map((brand) => (
            <motion.div
              key={brand.name}
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } } }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="group cursor-pointer relative bg-card border border-border rounded-2xl p-5 flex flex-col items-center justify-center h-28 text-center transition-all duration-300 overflow-hidden hover:border-primary/25 hover:shadow-[0_8px_30px_rgba(0,240,255,0.06)]"
            >
              {/* Subtle glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-accent/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />

              <span className="font-space font-black text-2xl tracking-tighter text-muted-foreground group-hover:text-primary transition-colors duration-300 select-none uppercase relative z-10">
                {brand.logoText}
              </span>
              <span className="text-[11px] font-semibold text-muted-foreground group-hover:text-foreground mt-1.5 transition-colors duration-300 relative z-10">
                {brand.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
