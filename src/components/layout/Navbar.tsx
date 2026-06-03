"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { Search, ShoppingCart, Sun, Moon, Menu, X, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, cartCount, setIsCartOpen, searchQuery, setSearchQuery } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = ["Products", "Brands", "Categories", "Flash Sale", "Why Us", "Reviews"];

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-500 ${
      isScrolled
        ? "bg-background/80 backdrop-blur-xl border-b border-primary/10 shadow-[0_0_40px_-10px_rgba(0,240,255,0.1)]"
        : "bg-transparent border-b border-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">

        {/* Logo */}
        <div
          className="flex items-center gap-2.5 cursor-pointer group flex-shrink-0"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-primary flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.35)] group-hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all duration-300">
            <Zap className="w-4.5 h-4.5 text-background" fill="currentColor" />
          </div>
          <span className="font-space font-bold text-xl sm:text-2xl tracking-tight">
            <span className="text-foreground">Mobile</span>
            <span className="text-neon-gradient">Hub</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-semibold text-muted-foreground">
          {navLinks.map((item) => {
            const sectionId = item.toLowerCase().replace(" ", "-");
            return (
              <button
                key={item}
                onClick={() => handleNavClick(sectionId)}
                className="px-3 py-2 rounded-lg hover:text-primary hover:bg-primary/5 transition-all duration-200 cursor-pointer"
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Desktop Search */}
        <div className="hidden lg:flex items-center relative w-60">
          <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search phones..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-secondary border border-border rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-primary/40 focus:bg-card focus:shadow-[0_0_15px_rgba(0,240,255,0.08)] transition-all text-foreground placeholder:text-muted-foreground"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-border hover:border-primary/30 hover:bg-primary/5 hover:text-primary transition-all duration-200 text-muted-foreground cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center border border-border hover:border-primary/30 hover:bg-primary/5 hover:text-primary transition-all duration-200 text-muted-foreground cursor-pointer"
            aria-label="Open cart"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-cyan-400 to-primary text-background text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center animate-neon-pulse">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center border border-border hover:border-primary/30 hover:bg-primary/5 transition-all text-muted-foreground cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute w-full left-0 border-b border-border bg-background/95 backdrop-blur-xl px-4 py-5 flex flex-col gap-3 shadow-xl z-30"
          >
            <div className="relative w-full mb-1">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search phones..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-secondary border border-border rounded-xl py-2.5 pl-9 pr-4 text-sm focus:outline-none focus:border-primary/40 text-foreground"
              />
            </div>
            <nav className="flex flex-col gap-1 font-semibold">
              {navLinks.map((item) => {
                const sectionId = item.toLowerCase().replace(" ", "-");
                return (
                  <button
                    key={item}
                    onClick={() => handleNavClick(sectionId)}
                    className="text-left px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all cursor-pointer"
                  >
                    {item}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
