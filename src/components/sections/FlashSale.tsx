"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { PRODUCTS } from "@/data/products";
import { Zap, Clock, ShoppingCart, Flame } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export const FlashSale: React.FC = () => {
  const { addToCart, setQuickViewProduct } = useApp();
  const dealProducts = PRODUCTS.slice(0, 2);

  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 36, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 14, minutes: 36, seconds: 45 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const fmt = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="flash-sale" className="py-16 sm:py-24 bg-background relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left: Timer Panel */}
          <div className="lg:col-span-5 bg-card border border-border rounded-3xl p-8 space-y-7 relative overflow-hidden">
            {/* Top glow line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 bg-primary/8 border border-primary/20 text-primary px-3 py-1.5 rounded-xl font-bold text-xs uppercase tracking-wide">
                <Flame className="w-3.5 h-3.5" />
                Limited Time
              </div>
              <div className="w-10 h-10 bg-primary/8 border border-primary/15 rounded-xl flex items-center justify-center text-primary">
                <Zap className="w-5 h-5" />
              </div>
            </div>

            <div>
              <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground leading-tight tracking-tight">
                Flash Sale
                <span className="block text-neon-gradient">Ending Soon!</span>
              </h2>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                Grab these elite flagships before the counter hits zero. Limited stock at these prices.
              </p>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-3">
              {[
                { value: fmt(timeLeft.hours), label: "Hours" },
                { value: fmt(timeLeft.minutes), label: "Mins" },
                { value: fmt(timeLeft.seconds), label: "Secs", pulse: true },
              ].map(({ value, label, pulse }, i) => (
                <React.Fragment key={label}>
                  {i > 0 && <span className="font-space font-black text-2xl text-muted-foreground -mt-4">:</span>}
                  <div className="flex flex-col items-center">
                    <div className={`w-16 h-16 bg-secondary border border-border rounded-2xl flex items-center justify-center font-space font-black text-2xl text-foreground shadow-sm relative overflow-hidden ${pulse ? "border-primary/30" : ""}`}>
                      <div className="absolute inset-0 bg-gradient-to-b from-primary/3 to-transparent pointer-events-none" />
                      <span className="relative z-10">{value}</span>
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1.5">{label}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  Items selling fast!
                </span>
                <span className="text-primary">84% Claimed</span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden border border-border">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "84%" }}
                  transition={{ duration: 1.4, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-cyan-400 to-primary rounded-full shadow-[0_0_10px_rgba(0,240,255,0.4)] animate-data-stream"
                />
              </div>
              <p className="text-[10px] text-muted-foreground">Only 6 units remain at our fulfillment center.</p>
            </div>
          </div>

          {/* Right: Deal Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {dealProducts.map((product) => {
              const salePrice = Math.floor(product.price * 0.88);
              return (
                <div
                  key={`deal-${product.id}`}
                  className="group bg-card border border-border rounded-3xl p-6 flex flex-col justify-between hover:border-primary/25 hover:shadow-[0_8px_40px_rgba(0,240,255,0.08)] transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-red-500/90 text-white text-[10px] font-black uppercase rounded-lg">
                    12% Off
                  </div>

                  <div
                    onClick={() => setQuickViewProduct(product)}
                    className="aspect-square bg-secondary rounded-2xl flex items-center justify-center p-6 border border-border cursor-pointer relative overflow-hidden mb-4 hover:border-primary/20 transition-colors"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={120}
                      height={120}
                      className="object-contain transform group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{product.brand} Deal</span>
                    <h3 className="font-space font-bold text-base text-foreground mt-0.5 group-hover:text-primary transition-colors duration-200">{product.name}</h3>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between gap-4">
                    <div>
                      <span className="font-space font-black text-lg text-red-500 block">${salePrice}</span>
                      <span className="text-xs text-muted-foreground line-through">${product.price}</span>
                    </div>
                    <button
                      onClick={() => addToCart({ ...product, price: salePrice })}
                      className="px-4 py-2.5 bg-secondary border border-border hover:bg-primary hover:text-background hover:border-transparent text-foreground text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Claim Deal
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
