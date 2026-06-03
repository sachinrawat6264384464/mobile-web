"use client";

import React, { useState, useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";
import { X, Star, ShoppingCart, Shield, Truck, Award, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);

  // Reset quantity and color on product change
  useEffect(() => {
    if (quickViewProduct) {
      setQuantity(1);
      setSelectedColor(quickViewProduct.colors[0]?.name || "");
    }
  }, [quickViewProduct]);

  // Close on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        quickViewProduct &&
        modalRef.current &&
        !modalRef.current.contains(e.target as Node)
      ) {
        setQuickViewProduct(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [quickViewProduct, setQuickViewProduct]);

  // Lock scrolling when modal is open
  useEffect(() => {
    if (quickViewProduct) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity, selectedColor);
    setQuickViewProduct(null);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Glass backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-md"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          ref={modalRef}
          className="relative bg-background border border-border rounded-3xl overflow-hidden shadow-2xl w-full max-w-4xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-y-visible"
        >
          {/* Close button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-20 p-2 rounded-xl bg-secondary hover:bg-muted border border-border transition-all text-muted-foreground hover:text-foreground cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Image & Watermark */}
          <div className="w-full md:w-1/2 p-6 flex flex-col items-center justify-center bg-secondary border-b md:border-b-0 md:border-r border-border relative min-h-[300px] overflow-hidden">
            <div className="absolute top-6 left-6 font-space font-black text-6xl text-primary/4 pointer-events-none select-none uppercase">
              {quickViewProduct.brand}
            </div>
            <div className="absolute inset-0 tech-grid opacity-40 pointer-events-none" />
            <div className="relative w-64 h-64 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/4 to-transparent rounded-full blur-3xl" />
              <Image
                src={quickViewProduct.colors?.find(c => c.name === selectedColor)?.image || quickViewProduct.image}
                alt={quickViewProduct.name}
                width={240}
                height={240}
                className="object-contain drop-shadow-[0_20px_40px_rgba(0,240,255,0.1)] relative z-10"
                priority
                unoptimized
              />
            </div>
            {quickViewProduct.discountBadge && (
              <span className="absolute bottom-6 left-6 px-3 py-1 bg-gradient-to-r from-cyan-400 to-primary text-background text-xs font-black rounded-lg uppercase tracking-wider">
                {quickViewProduct.discountBadge}
              </span>
            )}
          </div>

          {/* Right: Spec list & Actions */}
          <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
            <div>
              {/* Brand and Rating */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  {quickViewProduct.brand} Flagship
                </span>
                <div className="flex items-center gap-1.5 bg-secondary border border-border px-2.5 py-1 rounded-lg">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-foreground">
                    {quickViewProduct.rating}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    ({quickViewProduct.reviewsCount})
                  </span>
                </div>
              </div>

              {/* Title & Price */}
              <h3 className="font-space font-extrabold text-2xl sm:text-3xl text-foreground mt-2">
                {quickViewProduct.name}
              </h3>
              <div className="flex items-baseline gap-3 mt-3">
                <span className="font-space font-black text-3xl text-neon-gradient">
                  ${quickViewProduct.price}
                </span>
                {quickViewProduct.originalPrice && (
                  <span className="text-base text-muted-foreground line-through">
                    ${quickViewProduct.originalPrice}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Color Swatch Picker */}
              {quickViewProduct.colors && quickViewProduct.colors.length > 0 && (
                <div className="mt-5 space-y-2">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Finish: <span className="text-foreground">{selectedColor}</span>
                  </h4>
                  <div className="flex gap-2.5">
                    {quickViewProduct.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${
                          selectedColor === color.name
                            ? "border-primary scale-110"
                            : "border-border hover:scale-105"
                        }`}
                        title={color.name}
                      >
                        <span
                          className="w-4.5 h-4.5 rounded-full block shadow-inner"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Specifications Table */}
              <div className="mt-6 space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Hardware Specifications
                </h4>
                <div className="border border-border rounded-xl divide-y divide-border overflow-hidden text-xs bg-secondary">
                  {[
                    { label: "Display", value: quickViewProduct.specs.screen },
                    { label: "Processor", value: quickViewProduct.specs.processor },
                    { label: "Camera", value: quickViewProduct.specs.camera },
                    { label: "Battery", value: quickViewProduct.specs.battery },
                    { label: "Storage", value: quickViewProduct.specs.storage },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex p-2.5 hover:bg-primary/4 transition-colors">
                      <span className="w-24 text-muted-foreground font-semibold">{label}</span>
                      <span className="flex-1 text-foreground font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Buying Options */}
            <div className="mt-8 pt-6 border-t border-border/50 space-y-4">
              <div className="flex items-center justify-between gap-4">
                {/* Quantity Control */}
                <div className="flex items-center border border-border rounded-xl bg-secondary p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 rounded-lg hover:bg-card transition-colors text-neutral-500 dark:text-neutral-400 cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-bold text-neutral-800 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 rounded-lg hover:bg-neutral-200 dark:hover:bg-zinc-800 transition-colors text-neutral-500 dark:text-neutral-400 cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 bg-gradient-to-r from-cyan-400 to-primary text-background font-bold rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.35)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart — ${(quickViewProduct.price * quantity).toLocaleString()}
                </button>
              </div>

              {/* Guarantees */}
              <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-2 px-1">
                <div className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-primary" />
                  <span>Genuine Product</span>
                </div>
                <div className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-primary" />
                  <span>Express Shipping</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-primary" />
                  <span>1-Year Warranty</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
