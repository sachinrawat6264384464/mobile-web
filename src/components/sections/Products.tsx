"use client";

import React, { useState, useEffect } from "react";
import { useApp, Product } from "@/context/AppContext";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import { Star, Eye, ShoppingCart, Heart, Search, Filter, ArrowRightLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const {
    addToCart,
    setQuickViewProduct,
    wishlist,
    toggleWishlist,
    compareIds,
    addToCompare,
    removeFromCompare,
  } = useApp();

  const [selectedColor, setSelectedColor] = useState(
    product.colors && product.colors.length > 0 ? product.colors[0].name : ""
  );

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="group bg-card border border-border rounded-3xl p-5 flex flex-col justify-between hover:border-primary/25 hover:shadow-[0_8px_40px_rgba(0,240,255,0.06)] transition-all duration-300 relative overflow-hidden"
    >
      {/* Top neon accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        {/* Badges + Actions */}
        <div className="flex items-center justify-between gap-2 mb-1">
          {product.discountBadge ? (
            <span className="px-2.5 py-1 bg-gradient-to-r from-cyan-400 to-primary text-background text-[10px] font-black uppercase rounded-lg">
              {product.discountBadge}
            </span>
          ) : <span />}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => isCompared ? removeFromCompare(product.id) : addToCompare(product.id)}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${isCompared
                ? "bg-primary/10 border-primary/30 text-primary"
                : "bg-secondary border-border text-muted-foreground hover:text-primary hover:border-primary/30"
              }`}
              aria-label="Compare specs"
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${isWishlisted
                ? "bg-red-500/10 border-red-500/30 text-red-500"
                : "bg-secondary border-border text-muted-foreground hover:text-red-400 hover:border-red-400/30"
              }`}
              aria-label="Wishlist"
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="aspect-square my-4 bg-secondary rounded-2xl flex items-center justify-center p-6 border border-border relative overflow-hidden">
          <Image
            src={product.colors?.find(c => c.name === selectedColor)?.image || product.image}
            alt={product.name}
            width={140}
            height={140}
            className="object-contain transform group-hover:scale-105 transition-transform duration-300"
            unoptimized
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <button
              onClick={() => setQuickViewProduct(product)}
              className="w-10 h-10 rounded-xl bg-secondary border border-primary/30 text-primary hover:bg-primary hover:text-background flex items-center justify-center transition-all cursor-pointer"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => addToCart(product, 1, selectedColor)}
              className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-400 to-primary text-background hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] flex items-center justify-center transition-all cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="flex items-center justify-between gap-1">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{product.brand}</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="text-xs font-bold text-foreground">{product.rating}</span>
          </div>
        </div>
        <h3 className="font-space font-bold text-base text-foreground mt-0.5 group-hover:text-primary transition-colors duration-200">
          {product.name}
        </h3>

        {/* Color swatches */}
        {product.colors && product.colors.length > 1 && (
          <div className="flex items-center gap-1.5 mt-2.5">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                  selectedColor === color.name ? "border-primary scale-110" : "border-border hover:scale-105"
                }`}
                title={color.name}
              >
                <span className="w-3 h-3 rounded-full block" style={{ backgroundColor: color.hex }} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Price + CTA */}
      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="font-space font-black text-lg text-foreground">${product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">${product.originalPrice}</span>
          )}
        </div>
        <button
          onClick={() => addToCart(product, 1, selectedColor)}
          className="px-3.5 py-2.5 bg-secondary border border-border hover:border-primary/40 hover:bg-primary hover:text-background text-foreground text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          Add
        </button>
      </div>
    </motion.div>
  );
};

export const Products: React.FC = () => {
  const { searchQuery, setSearchQuery, activeFilter, setActiveFilter } = useApp();
  const [filteredProducts, setFilteredProducts] = useState(PRODUCTS);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      const results = PRODUCTS.filter((product) => {
        const matchesCategory = activeFilter === "All" || product.category === activeFilter;
        const matchesSearch =
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      });
      setFilteredProducts(results);
      setIsLoading(false);
    }, 350);
    return () => clearTimeout(timer);
  }, [activeFilter, searchQuery]);

  return (
    <section id="products" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Premium Catalogue</span>
            <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground tracking-tight">
              Featured <span className="text-neon-gradient">Products</span>
            </h2>
            <p className="text-sm text-muted-foreground max-w-md">
              Handpicked selection of elite mobile devices and performance tech.
            </p>
          </div>

          <div className="relative w-full md:w-auto max-w-sm">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Find a smartphone model..."
              value={searchQuery}
              onChange={(e) => { setActiveFilter("All"); setSearchQuery(e.target.value); }}
              className="w-full pl-9 pr-4 py-3 bg-secondary border border-border rounded-xl text-sm focus:outline-none focus:border-primary/40 focus:shadow-[0_0_15px_rgba(0,240,255,0.07)] text-foreground placeholder:text-muted-foreground transition-all"
            />
          </div>
        </div>

        {/* Category filter tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 -mx-4 px-4 scrollbar-none">
          {["All Products", ...CATEGORIES.map((c) => c.name)].map((cat) => {
            const isActive = (cat === "All Products" ? "All" : cat) === activeFilter;
            return (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat === "All Products" ? "All" : cat)}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer border ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-400 to-primary text-background border-transparent shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                    : "bg-secondary text-muted-foreground border-border hover:border-primary/25 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={`sk-${idx}`}
                  className="bg-secondary border border-border rounded-3xl p-5 space-y-4 animate-pulse"
                >
                  <div className="aspect-square bg-muted rounded-2xl w-full" />
                  <div className="h-3.5 bg-muted rounded w-2/3" />
                  <div className="h-3.5 bg-muted rounded w-1/2" />
                  <div className="h-10 bg-muted rounded-xl w-full" />
                </div>
              ))
            ) : filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full py-20 flex flex-col items-center justify-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-secondary border border-border flex items-center justify-center text-muted-foreground">
                  <Filter className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-space font-bold text-foreground">No products found</h3>
                  <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                    We couldn&apos;t find any items matching &quot;{searchQuery}&quot; in &quot;{activeFilter}&quot;.
                  </p>
                </div>
              </motion.div>
            ) : (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
