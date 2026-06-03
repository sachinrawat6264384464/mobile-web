"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { PRODUCTS } from "@/data/products";
import { ArrowRight, ShieldCheck, Truck, Cpu, Battery, Camera } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const Hero: React.FC = () => {
  const { setQuickViewProduct } = useApp();
  const heroProducts = PRODUCTS.slice(0, 4);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroProducts.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [heroProducts.length]);

  const activeProduct = heroProducts[currentIndex];

  const specIcons = [
    { icon: Cpu, label: "OCTA-CORE", value: activeProduct.specs?.processor?.split(" ")[0] || "3.2 GHz" },
    { icon: Camera, label: "CAMERA", value: "200MP" },
    { icon: Battery, label: "BATTERY", value: activeProduct.specs?.battery?.split(" ")[0] || "5000mAh" },
  ];

  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-80px)] flex items-center pt-8 pb-16 bg-background">

      {/* Blueprint grid */}
      <div className="absolute inset-0 tech-grid opacity-60 pointer-events-none" />

      {/* Ambient radial glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/6 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">

          {/* LEFT: Brand + CTA */}
          <div className="lg:col-span-4 space-y-8 text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] text-primary uppercase font-space bg-primary/8 border border-primary/15 rounded-full px-3.5 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-neon-pulse" />
                NEO-TITANIUM SERIES
              </span>
              <h1 className="font-space font-bold text-4xl sm:text-5xl lg:text-5xl text-foreground leading-[1.05] tracking-tight">
                Experience
                <span className="block text-neon-gradient">Tomorrow</span>
                <span className="block">Today.</span>
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto lg:mx-0">
                Flagship-grade smartphones engineered for the next generation of power users.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-primary to-cyan-400 text-background font-bold text-sm rounded-xl shadow-[0_0_25px_rgba(0,240,255,0.25)] hover:shadow-[0_0_35px_rgba(0,240,255,0.4)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.getElementById("flash-sale")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full sm:w-auto px-6 py-3 border border-border hover:border-primary/40 hover:bg-primary/5 hover:text-primary font-bold text-sm rounded-xl transition-all duration-300 text-muted-foreground cursor-pointer"
              >
                View Flash Deals
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border max-w-sm mx-auto lg:mx-0">
              {[
                { icon: Truck, title: "Express Delivery", sub: "Same-day available" },
                { icon: ShieldCheck, title: "Brand Sealed", sub: "100% genuine" },
              ].map(({ icon: Icon, title, sub }) => (
                <div key={title} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary/8 border border-primary/15 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-foreground">{title}</p>
                    <p className="text-[10px] text-muted-foreground">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CENTER: Phone showcase */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center relative order-1 lg:order-2">
            {/* Outer glow ring */}
            <div className="relative w-[280px] h-[480px] sm:w-[310px] sm:h-[520px] flex items-center justify-center">
              {/* Animated ring */}
              <div className="absolute inset-0 rounded-[56px] border border-primary/15 animate-pulse" />
              <div className="absolute -inset-3 rounded-[68px] border border-primary/6" />

              {/* Corner brackets */}
              {[
                "-top-2 -left-2 border-t-2 border-l-2 rounded-tl-2xl",
                "-top-2 -right-2 border-t-2 border-r-2 rounded-tr-2xl",
                "-bottom-2 -left-2 border-b-2 border-l-2 rounded-bl-2xl",
                "-bottom-2 -right-2 border-b-2 border-r-2 rounded-br-2xl",
              ].map((cls, i) => (
                <div key={i} className={`absolute w-8 h-8 border-primary/50 ${cls}`} />
              ))}

              {/* Product image */}
              <div
                className="relative w-[180px] h-[310px] sm:w-[210px] sm:h-[360px] rounded-[40px] overflow-hidden cursor-pointer z-10"
                onClick={() => setQuickViewProduct(activeProduct)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.id}
                    initial={{ opacity: 0, scale: 0.85, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                    exit={{ opacity: 0, scale: 0.85, y: -16 }}
                    transition={{
                      opacity: { duration: 0.35 },
                      scale: { duration: 0.35 },
                      y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <Image
                      src={activeProduct.image}
                      alt={activeProduct.name}
                      width={210}
                      height={360}
                      className="object-cover w-full h-full drop-shadow-[0_24px_48px_rgba(0,240,255,0.15)]"
                      unoptimized
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Carousel dots */}
              <div className="absolute bottom-4 flex items-center gap-1.5 z-10">
                {heroProducts.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === idx ? "w-5 bg-primary shadow-[0_0_8px_rgba(0,240,255,0.6)]" : "w-1.5 bg-border hover:bg-primary/40"
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Spec HUD */}
          <div className="lg:col-span-4 space-y-6 text-center lg:text-right order-3">
            <div className="space-y-2">
              <span className="text-[10px] font-bold tracking-[0.25em] text-accent uppercase font-space block">
                STEALTH BLACK EDITION
              </span>
              <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground leading-tight tracking-tight">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeProduct.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="block"
                  >
                    {activeProduct.name}
                  </motion.span>
                </AnimatePresence>
              </h2>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto lg:mr-0 lg:ml-auto leading-relaxed">
                {activeProduct.description?.slice(0, 90)}...
              </p>
            </div>

            {/* Spec cards */}
            <div className="space-y-2 max-w-xs mx-auto lg:mr-0 lg:ml-auto">
              {specIcons.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 bg-secondary border border-border rounded-xl px-4 py-3 text-left hover:border-primary/25 hover:bg-primary/4 transition-all duration-200"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{label}</span>
                  </div>
                  <span className="text-xs font-bold text-foreground font-space">{value}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center lg:justify-end gap-3 pt-2">
              <span className="text-2xl font-bold text-foreground font-space">${activeProduct.price}</span>
              {activeProduct.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">${activeProduct.originalPrice}</span>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
