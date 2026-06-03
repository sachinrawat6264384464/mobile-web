"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { CATEGORIES } from "@/data/products";
import { Smartphone, Watch, Headphones, Zap, BatteryCharging, Usb } from "lucide-react";
import { motion } from "framer-motion";

const IconMap: { [key: string]: React.ElementType } = {
  Smartphone, Watch, Headphones, Zap, BatteryCharging, Usb
};

export const Categories: React.FC = () => {
  const { setActiveFilter } = useApp();

  const handleCategoryClick = (categoryName: string) => {
    setActiveFilter(categoryName);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="categories" className="py-16 sm:py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center space-y-2 mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Smart Selections</span>
          <h2 className="font-space font-bold text-2xl sm:text-3xl text-foreground uppercase tracking-wider">
            Explore <span className="text-neon-gradient">Categories</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Browse by product line. Tap a category to filter directly to products.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {CATEGORIES.map((cat) => {
            const IconComponent = IconMap[cat.icon] || Smartphone;
            return (
              <motion.div
                key={cat.name}
                variants={{ hidden: { opacity: 0, scale: 0.88 }, visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 120 } } }}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => handleCategoryClick(cat.name)}
                className="group cursor-pointer bg-card border border-border rounded-2xl p-6 flex flex-col items-center justify-center text-center min-h-[150px] hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(0,240,255,0.08)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/4 to-accent/4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
                <div className="w-12 h-12 rounded-xl bg-secondary border border-border flex items-center justify-center text-muted-foreground group-hover:bg-gradient-to-tr group-hover:from-cyan-400 group-hover:to-primary group-hover:text-background group-hover:border-transparent transition-all duration-300 shadow-sm relative z-10">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="mt-4 relative z-10">
                  <h3 className="font-space font-bold text-sm text-foreground group-hover:text-primary transition-colors duration-200">{cat.name}</h3>
                  <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mt-0.5">{cat.count} Items</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
