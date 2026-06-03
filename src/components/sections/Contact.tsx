"use client";

import React, { useState } from "react";
import { Mail, Phone, Clock, MapPin, Send, MessageSquare } from "lucide-react";
import { useApp } from "@/context/AppContext";

export const Contact: React.FC = () => {
  const { showToast } = useApp();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputClass = "w-full px-4 py-3 bg-secondary border border-border rounded-xl text-sm focus:outline-none focus:border-primary/40 focus:shadow-[0_0_12px_rgba(0,240,255,0.06)] text-foreground placeholder:text-muted-foreground transition-all";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      showToast("Message sent! We'll reply within 2 hours.", "success");
      setFormData({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center space-y-2 mb-12 sm:mb-14">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Get in Touch</span>
          <h2 className="font-space font-bold text-2xl sm:text-4xl text-foreground uppercase tracking-wider">
            Contact Us & <span className="text-neon-gradient">Find Our Store</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Questions? Message our support team or visit us at our flagship store.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* Left: Form */}
          <div className="lg:col-span-5 bg-card border border-border p-7 sm:p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4.5 h-4.5 text-primary" />
                <h3 className="font-space font-bold text-base text-foreground">Send Us a Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="form-name" className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-1.5">Your Name</label>
                  <input type="text" id="form-name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} placeholder="Enter your name" />
                </div>
                <div>
                  <label htmlFor="form-email" className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-1.5">Email Address</label>
                  <input type="email" id="form-email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} placeholder="Enter your email" />
                </div>
                <div>
                  <label htmlFor="form-message" className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block mb-1.5">Message</label>
                  <textarea id="form-message" required rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${inputClass} resize-none`} placeholder="Describe your request..." />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-primary text-background font-bold rounded-xl shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.35)] hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border mt-6 text-left">
              {[
                { icon: Phone, label: "Call Center", text: "+1 (800) 555-6789", href: "tel:+18005556789" },
                { icon: Mail, label: "Write Us", text: "support@mobilehub.com", href: "mailto:support@mobilehub.com" },
              ].map(({ icon: Icon, label, text, href }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <Icon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{label}</h4>
                    <a href={href} className="text-xs font-bold text-foreground truncate block hover:text-primary transition-colors">{text}</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Map */}
          <div className="lg:col-span-7 bg-card border border-border p-6 sm:p-7 rounded-3xl flex flex-col gap-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4.5 h-4.5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-space font-bold text-sm text-foreground">MobileHub San Francisco</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">102 Tech Plaza, Silicon Boulevard, CA 94107</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-secondary border border-border px-3.5 py-1.5 rounded-xl flex-shrink-0">
                <Clock className="w-3.5 h-3.5 text-primary" />
                <span className="text-[10px] font-bold text-muted-foreground">9:00 AM - 8:00 PM</span>
              </div>
            </div>

            <div className="flex-1 w-full bg-secondary rounded-2xl overflow-hidden relative border border-border min-h-[300px]">
              {/* Map SVG - now styled for dark theme */}
              <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,80 Q100,100 200,50 T400,90 L400,0 L0,0 Z" fill="rgba(0,240,255,0.04)" />
                <line x1="50" y1="0" x2="50" y2="400" stroke="rgba(0,240,255,0.08)" strokeWidth="6" />
                <line x1="180" y1="0" x2="180" y2="400" stroke="rgba(0,240,255,0.1)" strokeWidth="8" />
                <line x1="320" y1="0" x2="320" y2="400" stroke="rgba(0,240,255,0.07)" strokeWidth="5" />
                <line x1="0" y1="120" x2="500" y2="120" stroke="rgba(0,240,255,0.09)" strokeWidth="7" />
                <line x1="0" y1="260" x2="500" y2="260" stroke="rgba(0,240,255,0.1)" strokeWidth="8" />
                <line x1="100" y1="0" x2="150" y2="400" stroke="rgba(0,240,255,0.04)" strokeWidth="2.5" />
                <line x1="250" y1="0" x2="220" y2="400" stroke="rgba(0,240,255,0.04)" strokeWidth="2" />
                <line x1="0" y1="60" x2="500" y2="80" stroke="rgba(0,240,255,0.04)" strokeWidth="2.5" />
                <line x1="0" y1="190" x2="500" y2="170" stroke="rgba(0,240,255,0.04)" strokeWidth="2" />
                <line x1="0" y1="340" x2="500" y2="350" stroke="rgba(0,240,255,0.06)" strokeWidth="3" />
              </svg>

              {/* Location pin */}
              <div className="absolute top-[180px] left-[170px] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary/15 absolute -top-2 animate-ping" />
                <div className="w-7 h-7 rounded-full bg-primary/25 absolute top-0.5 animate-pulse" />
                <div className="w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-primary border-2 border-background shadow-[0_0_16px_rgba(0,240,255,0.5)] relative z-10" />
                <div className="bg-card border border-primary/30 text-foreground text-[9px] font-space font-bold px-2.5 py-1 rounded-lg mt-2 shadow-lg whitespace-nowrap">
                  MobileHub HQ
                </div>
              </div>

              <div className="absolute bottom-3 left-3 bg-card/80 border border-border text-muted-foreground text-[8px] font-mono font-bold px-2 py-0.5 rounded">
                37.7749° N, 122.4194° W
              </div>
              <button
                onClick={() => window.open("https://maps.google.com", "_blank")}
                className="absolute bottom-3 right-3 px-3 py-1.5 bg-card hover:bg-primary hover:text-background text-foreground text-[10px] font-bold border border-border hover:border-transparent rounded-lg flex items-center gap-1.5 cursor-pointer transition-all duration-200 shadow-md"
              >
                <MapPin className="w-3.5 h-3.5" />
                Get Directions
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
