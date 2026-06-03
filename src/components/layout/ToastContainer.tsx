"use client";

import React, { useEffect } from "react";
import { useApp, Toast } from "@/context/AppContext";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ToastItem: React.FC<{ toast: Toast }> = ({ toast }) => {
  const { removeToast } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      removeToast(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, removeToast]);

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-green-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />
  };

  const borders = {
    success: "border-green-500/20 dark:border-green-500/30",
    info: "border-blue-500/20 dark:border-blue-500/30",
    error: "border-red-500/20 dark:border-red-500/30"
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 50, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 50, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`flex items-center gap-3 p-4 border bg-card/95 backdrop-blur-md rounded-2xl shadow-lg w-72 sm:w-80 ${borders[toast.type]} text-foreground pointer-events-auto`}
    >
      <div className="flex-shrink-0">{icons[toast.type]}</div>
      <p className="text-xs sm:text-sm font-space font-semibold flex-1 leading-snug">
        {toast.message}
      </p>
      <button
        onClick={() => removeToast(toast.id)}
        className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

export const ToastContainer: React.FC = () => {
  const { toasts } = useApp();

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2.5 max-w-full pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  );
};
