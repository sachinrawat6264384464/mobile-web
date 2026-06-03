"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, User, Bot, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
}

const FAQ_OPTIONS = [
  { q: "How fast is delivery?", a: "Express same-day shipping is active in metro areas for orders before 2:00 PM. Nationwide 2-day delivery is free for all flagships." },
  { q: "Tell me about EMI plans", a: "We support No-Cost EMI plans spanning 3 to 12 months with all credit cards. Simply select credit card EMI at checkout." },
  { q: "How does Trade-In work?", a: "Select trade-in during checkout, choose your old device and grade its condition. We deduct its value instantly, and swap the devices on your doorstep!" }
];

export const SupportWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: "bot", text: "Hi! Welcome to MobileHub Tech Support. How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // User message
    const userMsg: ChatMessage = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      // Check if user text matches an FAQ answer
      const matchedFaq = FAQ_OPTIONS.find((option) =>
        text.toLowerCase().includes(option.q.toLowerCase())
      );

      const responseText = matchedFaq
        ? matchedFaq.a
        : "Thanks for your question! A MobileHub support expert is being connected to help you further. You will receive a notification in a moment.";

      setMessages((prev) => [...prev, { sender: "bot", text: responseText }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Chat Window Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            className="w-80 sm:w-96 h-[450px] bg-background/95 backdrop-blur-md border border-border rounded-3xl shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">
                  AI
                </div>
                <div>
                  <h4 className="font-poppins font-bold text-sm">Hub Assistant</h4>
                  <span className="text-[10px] opacity-75 font-semibold">Online • 24/7 Support</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 transition-colors text-white cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages Logs */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2.5 max-w-[85%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white ${
                    msg.sender === "user" ? "bg-purple-600" : "bg-blue-600"
                  }`}>
                    {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>

                  <div className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-purple-600 text-white rounded-tr-none"
                      : "bg-neutral-100 dark:bg-zinc-900 text-neutral-800 dark:text-neutral-200 rounded-tl-none"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* FAQ quick suggestions */}
            {messages.length === 1 && (
              <div className="px-4 pb-3 space-y-1.5 text-left">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                  Common Inquiries
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {FAQ_OPTIONS.map((option) => (
                    <button
                      key={option.q}
                      onClick={() => handleSendMessage(option.q)}
                      className="text-[11px] font-bold bg-secondary text-neutral-600 dark:text-neutral-300 hover:bg-card px-2.5 py-1.5 rounded-lg border border-border transition-colors cursor-pointer"
                    >
                      {option.q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input Form Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 border-t border-neutral-200 dark:border-zinc-800 bg-neutral-50 dark:bg-zinc-900/20 flex gap-2"
            >
              <input
                type="text"
                placeholder="Ask something..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1 px-4 py-2 border border-border rounded-xl bg-background text-neutral-800 dark:text-white focus:outline-none text-xs sm:text-sm"
              />
              <button
                type="submit"
                className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center cursor-pointer transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Button Bubble */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 text-white flex items-center justify-center shadow-lg hover:shadow-blue-500/25 transition-transform hover:scale-105 duration-200 cursor-pointer relative"
        aria-label="Open support chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-black rounded-full animate-ping" />
        )}
      </button>
      
    </div>
  );
};
