"use client";

import React, { useEffect, useId, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { getFocusableElements, trapFocusWithinContainer } from "@/lib/focus";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  width?: "sm" | "md" | "lg" | "full";
  footer?: React.ReactNode;
  className?: string;
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  width = "md",
  footer,
  className,
}) => {
  const titleId = useId();
  const subtitleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      if (!wasOpenRef.current) {
        previousFocusRef.current =
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";

      const frameId = window.requestAnimationFrame(() => {
        const panel = panelRef.current;
        if (!panel) return;
        const focusables = getFocusableElements(panel);
        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          panel.focus();
        }
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onCloseRef.current();
          return;
        }
        trapFocusWithinContainer(e, panelRef.current);
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.cancelAnimationFrame(frameId);
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }

    document.body.style.overflow = "";
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const triggerEl = previousFocusRef.current;
      previousFocusRef.current = null;
      if (triggerEl && triggerEl.isConnected) {
        window.requestAnimationFrame(() => triggerEl.focus());
      }
    }
  }, [isOpen]);

  const widthClasses = {
    sm: "max-w-xs",
    md: "max-w-md",
    lg: "max-w-lg sm:max-w-xl",
    full: "max-w-full",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-charcoal-900/40 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 flex max-w-full pl-6 sm:pl-10">
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-labelledby={title ? titleId : undefined}
              aria-label={!title ? "Shopping bag drawer" : undefined}
              aria-describedby={subtitle ? subtitleId : undefined}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className={cn(
                "w-screen h-full bg-blush-50 border-l border-tulip-200/80 shadow-2xl flex flex-col justify-between overflow-hidden focus:outline-none",
                widthClasses[width],
                className
              )}
            >
              {/* Header */}
              <div className="shrink-0 px-6 py-5 border-b border-tulip-200/60 flex items-center justify-between bg-white/60 backdrop-blur-xs">
                <div>
                  {title && (
                    <h3
                      id={titleId}
                      className="font-serif text-2xl font-normal text-charcoal-900 tracking-tight"
                    >
                      {title}
                    </h3>
                  )}
                  {subtitle && (
                    <p
                      id={subtitleId}
                      className="font-sans text-xs text-charcoal-500 mt-0.5"
                    >
                      {subtitle}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 -mr-2 rounded-full text-charcoal-500 hover:text-charcoal-900 hover:bg-tulip-100/60 transition-colors"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin">
                {children}
              </div>

              {/* Sticky Footer */}
              {footer && (
                <div className="shrink-0 sticky bottom-0 px-6 py-4 border-t border-tulip-200/60 bg-white/95 backdrop-blur-xs shadow-[0_-4px_20px_-6px_rgba(74,59,64,0.08)]">
                  {footer}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
