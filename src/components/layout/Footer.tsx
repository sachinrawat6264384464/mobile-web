"use client";

import React from "react";
import { Zap, Mail, Phone, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  const navSections = [
    {
      title: "Shop Categories",
      links: ["Smartphones", "Smart Watches", "Earbuds", "Chargers & Cables", "Power Banks"],
    },
    {
      title: "Support & Services",
      links: ["Track Your Order", "Official Warranty", "Easy 7-Day Returns", "EMI & Financing", "Help Center / FAQs"],
    },
  ];

  return (
    <footer className="bg-background border-t border-border pt-16 pb-8 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-14">

          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-primary flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                <Zap className="w-4.5 h-4.5 text-background" fill="currentColor" />
              </div>
              <span className="font-space font-bold text-xl tracking-tight">
                <span className="text-foreground">Mobile</span>
                <span className="text-neon-gradient">Hub</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[260px]">
              Your ultimate destination for the latest premium smartphones, smartwatch tech, and elite audio accessories.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                { label: "Facebook", path: "M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" },
                { label: "Twitter", path: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
              <a
                href="#"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 cursor-pointer"
              >
                <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {navSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-space font-bold text-xs text-foreground uppercase tracking-[0.12em] mb-5">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#products"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="font-space font-bold text-xs text-foreground uppercase tracking-[0.12em] mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              {[
                { icon: MapPin, text: "102 Tech Plaza, Silicon Blvd, San Francisco, CA 94107" },
                { icon: Phone, text: "+1 (800) 555-6789", href: "tel:+18005556789" },
                { icon: Mail, text: "support@mobilehub.com", href: "mailto:support@mobilehub.com" },
              ].map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  {href ? (
                    <a href={href} className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">{text}</a>
                  ) : (
                    <span className="text-sm text-muted-foreground leading-relaxed">{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="h-px bg-border mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} MobileHub Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((link) => (
              <a key={link} href="#" className="hover:text-primary transition-colors duration-200">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
