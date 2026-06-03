"use client";

import React, { useRef, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const CartSidebar: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    cartTotal,
    clearCart,
  } = useApp();

  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (isCartOpen && sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setIsCartOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isCartOpen, setIsCartOpen]);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            ref={sidebarRef}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-background border-l border-border shadow-2xl z-50 flex flex-col"
          >
            {/* Neon top accent */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            {/* Header */}
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="font-space font-bold text-base text-foreground">
                  Your Cart <span className="text-muted-foreground font-semibold text-sm">({cart.length})</span>
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-lg hover:bg-secondary border border-transparent hover:border-border transition-all text-muted-foreground cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-secondary border border-border flex items-center justify-center text-muted-foreground">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-space font-bold text-foreground">Cart is empty</h3>
                    <p className="text-sm text-muted-foreground mt-1 max-w-[250px]">
                      Add some premium devices to get started.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-2.5 bg-gradient-to-r from-cyan-400 to-primary text-background font-bold text-sm rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all cursor-pointer"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3.5 border border-border bg-card rounded-2xl flex items-center gap-4 group hover:border-primary/20 transition-colors"
                  >
                    <div className="relative w-18 h-18 bg-secondary rounded-xl overflow-hidden flex items-center justify-center border border-border flex-shrink-0">
                      <Image
                        src={item.product.colors?.find(c => c.name === item.selectedColor)?.image || item.product.image}
                        alt={item.product.name}
                        width={68}
                        height={68}
                        className="object-contain transform group-hover:scale-105 transition-transform duration-300"
                        unoptimized
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-space font-bold text-sm text-foreground truncate">{item.product.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.product.brand} • ${item.product.price}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-border rounded-xl bg-secondary overflow-hidden">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="px-2.5 py-1.5 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-foreground">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="px-2.5 py-1.5 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between h-16 py-0.5">
                      <span className="font-space font-black text-sm text-foreground">${item.product.price * item.quantity}</span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors cursor-pointer rounded-lg hover:bg-red-500/10"
                        aria-label="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Checkout footer */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-border bg-secondary/50 relative">
                <div className="space-y-2 mb-5">
                  {[
                    { label: "Subtotal", value: `$${cartTotal}`, cls: "text-foreground" },
                    { label: "Shipping", value: "Free", cls: "text-green-400" },
                    { label: "Taxes", value: "At checkout", cls: "text-muted-foreground" },
                  ].map(({ label, value, cls }) => (
                    <div key={label} className="flex justify-between text-sm text-muted-foreground">
                      <span>{label}</span>
                      <span className={`font-semibold ${cls}`}>{value}</span>
                    </div>
                  ))}
                  <div className="h-px bg-border my-2" />
                  <div className="flex justify-between font-space font-bold text-base text-foreground">
                    <span>Total</span>
                    <span className="text-primary">${cartTotal}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={clearCart}
                    className="py-3 px-4 border border-border hover:border-border/70 hover:bg-secondary font-bold text-sm rounded-xl text-muted-foreground transition-colors cursor-pointer"
                  >
                    Clear Cart
                  </button>
                  <button
                    onClick={() => alert("Checkout flow — Thank you for shopping with MobileHub!")}
                    className="py-3 px-4 bg-gradient-to-r from-cyan-400 to-primary text-background font-bold text-sm rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_28px_rgba(0,240,255,0.3)] flex items-center justify-center gap-1.5 transition-all cursor-pointer group"
                  >
                    Checkout
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
