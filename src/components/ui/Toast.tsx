"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "info";

export interface ToastItem {
  id: string;
  title: string;
  message?: string;
  type?: ToastType;
  duration?: number;
}

interface ToastContextType {
  toast: (options: Omit<ToastItem, "id">) => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    ({ title, message, type = "info", duration = 4000 }: Omit<ToastItem, "id">) => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, title, message, type, duration }]);

      setTimeout(() => {
        dismiss(id);
      }, duration);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none p-4 sm:p-0">
        <AnimatePresence>
          {toasts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className={cn(
                "pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-card backdrop-blur-md bg-blush-50/95 transition-all",
                item.type === "success" && "border-rose-300 text-charcoal-900",
                item.type === "error" && "border-red-300 text-charcoal-900",
                item.type === "info" && "border-tulip-300 text-charcoal-900"
              )}
            >
              <div className="mt-0.5 shrink-0">
                {item.type === "success" && (
                  <CheckCircle2 className="w-5 h-5 text-rose-500" />
                )}
                {item.type === "error" && (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                )}
                {item.type === "info" && (
                  <Info className="w-5 h-5 text-rose-400" />
                )}
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-sans font-medium text-charcoal-900">
                  {item.title}
                </p>
                {item.message && (
                  <p className="text-xs font-sans text-charcoal-500 mt-0.5 leading-relaxed">
                    {item.message}
                  </p>
                )}
              </div>
              <button
                onClick={() => dismiss(item.id)}
                className="text-charcoal-400 hover:text-charcoal-700 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
