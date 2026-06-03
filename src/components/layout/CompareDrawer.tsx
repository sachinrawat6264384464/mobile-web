"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { PRODUCTS } from "@/data/products";
import { X, ArrowRightLeft, ShoppingCart, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const CompareDrawer: React.FC = () => {
  const {
    compareIds,
    removeFromCompare,
    clearCompare,
    isCompareOpen,
    setIsCompareOpen,
    addToCart
  } = useApp();

  const comparedProducts = PRODUCTS.filter((p) => compareIds.includes(p.id));

  return (
    <AnimatePresence>
      {isCompareOpen && compareIds.length > 0 && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 180 }}
          className="fixed bottom-0 left-0 right-0 bg-background border-t border-border shadow-2xl z-40 max-h-[85vh] overflow-y-auto flex flex-col"
        >
          {/* Header Panel */}
          <div className="bg-secondary p-4 border-b border-border flex items-center justify-between px-6 sm:px-8">
            <div className="flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5 text-accent" />
              <h3 className="font-poppins font-bold text-sm sm:text-base text-neutral-800 dark:text-white">
                Compare Flagships ({comparedProducts.length}/3)
              </h3>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={clearCompare}
                className="text-xs font-bold text-neutral-500 hover:text-red-500 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All
              </button>
              <button
                onClick={() => setIsCompareOpen(false)}
                className="p-1 rounded-lg hover:bg-secondary transition-colors text-neutral-400 hover:text-neutral-600 dark:hover:text-white cursor-pointer"
                aria-label="Minimize Compare"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Comparison Matrix Grid */}
          <div className="p-6 sm:p-8 max-w-7xl mx-auto w-full overflow-x-auto">
            <div className="min-w-[700px] grid grid-cols-4 gap-6 divide-x divide-border">
              
              {/* Leftmost Row Title Column */}
              <div className="space-y-12 pr-4 pt-36 font-poppins font-bold text-xs uppercase tracking-widest text-neutral-400">
                <div className="h-20 flex items-center">Model Details</div>
                <div className="h-12 flex items-center border-t border-border pt-4">Screen</div>
                <div className="h-12 flex items-center border-t border-border pt-4">Processor</div>
                <div className="h-12 flex items-center border-t border-border pt-4">Camera</div>
                <div className="h-12 flex items-center border-t border-border pt-4">Battery</div>
                <div className="h-12 flex items-center border-t border-border pt-4">Storage</div>
              </div>

              {/* Product Columns */}
              {Array.from({ length: 3 }).map((_, idx) => {
                const product = comparedProducts[idx];
                if (!product) {
                  return (
                    <div
                      key={`empty-col-${idx}`}
                      className="pl-6 flex flex-col items-center justify-center border-dashed border-2 border-neutral-100 dark:border-zinc-900/40 rounded-3xl min-h-[400px] text-center p-6 text-neutral-400/80"
                    >
                      <ArrowRightLeft className="w-8 h-8 opacity-20 mb-2" />
                      <span className="text-xs font-semibold">Select another device</span>
                    </div>
                  );
                }

                return (
                  <div key={product.id} className="pl-6 flex flex-col justify-between space-y-12">
                    {/* Header: Image, Title, Price, Remove button */}
                    <div className="space-y-4 relative group">
                      <button
                        onClick={() => removeFromCompare(product.id)}
                        className="absolute top-0 right-0 p-1.5 rounded-lg bg-secondary text-neutral-400 hover:text-red-500 cursor-pointer"
                        title="Remove from comparison"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <div className="w-24 h-24 mx-auto flex items-center justify-center bg-secondary rounded-2xl p-3">
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={80}
                          height={80}
                          className="object-contain"
                          unoptimized
                        />
                      </div>

                      <div className="text-center">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                          {product.brand}
                        </span>
                        <h4 className="font-poppins font-bold text-sm text-neutral-900 dark:text-white line-clamp-1">
                          {product.name}
                        </h4>
                        <span className="font-poppins font-black text-sm bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent block mt-1">
                          ${product.price}
                        </span>
                      </div>
                    </div>

                    {/* Specs Row Blocks */}
                    <div className="space-y-12 text-xs text-neutral-600 dark:text-neutral-300 font-semibold leading-relaxed">
                      {/* Screen */}
                      <div className="h-12 border-t border-border pt-4 flex items-center">
                        {product.specs.screen}
                      </div>
                      {/* Processor */}
                      <div className="h-12 border-t border-border pt-4 flex items-center font-bold text-neutral-950 dark:text-white">
                        {product.specs.processor}
                      </div>
                      {/* Camera */}
                      <div className="h-12 border-t border-border pt-4 flex items-center line-clamp-2">
                        {product.specs.camera}
                      </div>
                      {/* Battery */}
                      <div className="h-12 border-t border-border pt-4 flex items-center">
                        {product.specs.battery}
                      </div>
                      {/* Storage */}
                      <div className="h-12 border-t border-border pt-4 flex items-center">
                        {product.specs.storage}
                      </div>
                    </div>

                    {/* Add to Cart CTA */}
                    <div className="pt-4">
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 text-zinc-950 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        Buy {product.name.split(" ")[0]}
                      </button>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
