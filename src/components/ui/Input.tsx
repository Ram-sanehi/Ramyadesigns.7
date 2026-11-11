"use strict";
import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { className, label, error, helperText, leftIcon, rightIcon, id, ...props },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-700"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3.5 text-charcoal-400 pointer-events-none flex items-center">
              {leftIcon}
            </div>
          )}
          <input
            id={inputId}
            ref={ref}
            className={cn(
              "w-full bg-white/80 text-charcoal-900 placeholder:text-charcoal-400 font-sans text-sm rounded-DEFAULT border border-rose-200/90 px-4 py-3 transition-all duration-200",
              "focus:outline-none focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-tulip-200/50 shadow-xs",
              leftIcon ? "pl-10" : "pl-4",
              rightIcon ? "pr-10" : "pr-4",
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "",
              className
            )}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3.5 text-charcoal-400 flex items-center">
              {rightIcon}
            </div>
          )}
        </div>
        {error ? (
          <p className="text-xs text-red-500 font-sans mt-0.5">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-charcoal-500 font-sans mt-0.5">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const textareaId =
      id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-xs font-sans font-medium uppercase tracking-wider text-charcoal-700"
          >
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={cn(
            "w-full bg-white/80 text-charcoal-900 placeholder:text-charcoal-400 font-sans text-sm rounded-DEFAULT border border-rose-200/90 px-4 py-3 transition-all duration-200 min-h-[110px]",
            "focus:outline-none focus:border-rose-500 focus:bg-white focus:ring-2 focus:ring-tulip-200/50 shadow-xs resize-y",
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-100"
              : "",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-xs text-red-500 font-sans mt-0.5">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-charcoal-500 font-sans mt-0.5">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
