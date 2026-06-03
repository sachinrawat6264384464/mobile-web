"use client";

import React from "react";
import { CheckCircle2, Apple, Play, Zap } from "lucide-react";

export const AppDownload: React.FC = () => {
  return (
    <section id="app-download" className="py-16 sm:py-24 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left: Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="relative w-[260px] h-[520px] bg-card rounded-[48px] p-3 border border-primary/15 shadow-[0_0_60px_rgba(0,240,255,0.08)]">
              {/* Dynamic island */}
              <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-24 h-5 bg-background rounded-full z-20 flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                <span className="w-7 h-0.5 bg-border rounded-full" />
              </div>

              {/* Screen */}
              <div className="w-full h-full bg-gradient-to-b from-background via-card to-secondary rounded-[38px] overflow-hidden p-5 pt-12 relative flex flex-col justify-between select-none border border-border/50">

                {/* App Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-400 to-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,240,255,0.4)]">
                      <Zap className="w-3 h-3 text-background" fill="currentColor" />
                    </div>
                    <span className="text-[11px] font-space font-bold text-foreground">MobileHub</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-semibold">9:41 AM</span>
                </div>

                {/* Promo Banner */}
                <div className="bg-primary/8 border border-primary/15 rounded-2xl p-3.5 space-y-1.5 mt-4">
                  <span className="text-[8px] bg-primary text-background font-black px-2 py-0.5 rounded-md uppercase">App Exclusive</span>
                  <h4 className="text-xs font-space font-bold text-foreground">Get Extra $50 Off</h4>
                  <p className="text-[9px] text-muted-foreground">
                    Use <span className="text-primary font-bold">MBO50</span> on your first order.
                  </p>
                </div>

                {/* Products mock */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[10px] font-bold text-muted-foreground">Hot Deals</span>
                    <span className="text-[9px] text-primary font-semibold">See All</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { name: "iPhone 16 Pro", label: "iPhone 16", price: "$1,199" },
                      { name: "S25 Ultra", label: "S25 Ultra", price: "$1,299" },
                    ].map((p) => (
                      <div key={p.name} className="bg-secondary border border-border p-2 rounded-xl flex flex-col items-center">
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-[8px] font-bold text-muted-foreground uppercase text-center leading-tight">
                          {p.label}
                        </div>
                        <span className="text-[9px] font-bold text-foreground mt-1.5">{p.name}</span>
                        <span className="text-[9px] text-primary font-black">{p.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Nav */}
                <div className="flex items-center justify-between border-t border-border pt-3 mt-2 text-[10px] text-muted-foreground font-semibold">
                  <span className="text-primary font-bold">Home</span>
                  <span>Search</span>
                  <span>Cart</span>
                  <span>Profile</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-7 space-y-7 order-1 lg:order-2 text-center lg:text-left">
            <div className="space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Anytime, Anywhere</span>
              <h2 className="font-space font-bold text-3xl sm:text-4xl text-foreground uppercase tracking-wide leading-[1.1]">
                MobileHub on <span className="text-neon-gradient">Your Smartphone</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
                Download the official app to track orders, access app-exclusive vouchers, and enjoy lightning-fast checkout.
              </p>
            </div>

            <div className="space-y-3 max-w-md mx-auto lg:mx-0 text-left">
              {[
                "Real-time order shipment tracking",
                "App-only coupon discount codes",
                "Instant checkout with saved methods",
                "Live alerts on flash deals",
              ].map((bullet) => (
                <div key={bullet} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4.5 h-4.5 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground/80 font-medium">{bullet}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              {[
                { icon: Apple, sub: "Download on the", title: "App Store" },
                { icon: Play, sub: "Get it on", title: "Google Play" },
              ].map(({ icon: Icon, sub, title }) => (
                <a
                  key={title}
                  href="#"
                  className="w-full sm:w-48 py-3.5 bg-card border border-border hover:border-primary/35 hover:shadow-[0_4px_20px_rgba(0,240,255,0.07)] text-foreground rounded-2xl flex items-center justify-center gap-3 transition-all duration-200 cursor-pointer"
                >
                  <Icon className="w-5 h-5 fill-current" />
                  <div className="text-left leading-none">
                    <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">{sub}</span>
                    <h4 className="font-space font-bold text-sm mt-0.5">{title}</h4>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
