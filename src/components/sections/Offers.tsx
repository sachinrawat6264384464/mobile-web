"use client";

import React from "react";
import { CreditCard, ArrowRightLeft, Percent, Gift, Copy, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { motion } from "framer-motion";

interface OfferCardProps {
  icon: React.ElementType;
  title: string;
  badge: string;
  badgeColor?: string;
  description: string;
  actionText: string;
  code?: string;
}

const OfferCard: React.FC<OfferCardProps> = ({ icon: Icon, title, badge, description, actionText, code }) => {
  const { showToast } = useApp();
  const [copied, setCopied] = React.useState(false);

  const handleAction = () => {
    if (code) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      showToast(`Code ${code} copied!`, "success");
      setTimeout(() => setCopied(false), 2000);
    } else {
      showToast("Offer activated! Valid at checkout.", "success");
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative bg-card border border-dashed border-border rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(0,240,255,0.07)] transition-all duration-300 overflow-hidden"
    >
      {/* Corner bracket accents */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-primary/20 rounded-tl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-primary/20 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/8 border border-primary/15 text-primary flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
          <span className="px-2.5 py-1 bg-gradient-to-r from-cyan-400 to-primary text-background text-[10px] font-black uppercase rounded-lg">
            {badge}
          </span>
        </div>
        <div className="space-y-1.5">
          <h3 className="font-space font-bold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors duration-200">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-border flex items-center justify-between gap-3">
        {code ? (
          <div className="flex items-center gap-1 bg-secondary border border-border px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-primary">
            {code}
          </div>
        ) : <span />}
        <button
          onClick={handleAction}
          className="px-4 py-2.5 bg-secondary border border-border hover:bg-primary hover:text-background hover:border-transparent text-foreground text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
        >
          {code ? (copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />) : <Percent className="w-3.5 h-3.5" />}
          {code ? (copied ? "Copied!" : "Copy Code") : actionText}
        </button>
      </div>
    </motion.div>
  );
};

export const Offers: React.FC = () => {
  return (
    <section id="offers" className="py-16 sm:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-12 sm:mb-14">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Smart Savings</span>
          <h2 className="font-space font-bold text-2xl sm:text-4xl text-foreground uppercase tracking-wider">
            Exclusive <span className="text-neon-gradient">Offers</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Take advantage of instant cashbacks, zero-interest EMIs, and device trade-in bonuses.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <OfferCard icon={CreditCard} title="Instant Bank Cashback" badge="Cashback" description="Flat $120 instant discount with Amex, Chase, or Visa credit cards at checkout." actionText="Claim Offer" />
          <OfferCard icon={ArrowRightLeft} title="Flagship Exchange Bonus" badge="Trade-In" description="Exchange older smartphones for up to $250 added trade-in value on iPhone 16 or S25 Ultra." actionText="Swap Device" />
          <OfferCard icon={Percent} title="0% No-Cost EMI" badge="Financing" description="Split your purchase up to 18 months with 0% interest and zero down payment." actionText="Apply Now" />
          <OfferCard icon={Gift} title="App Voucher Bonus" badge="Exclusive" description="Get $50 flat discount on accessories when ordering through our mobile app for the first time." actionText="Copy Code" code="MHV50" />
        </div>
      </div>
    </section>
  );
};
