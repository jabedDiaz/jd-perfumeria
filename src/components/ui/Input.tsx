import { InputHTMLAttributes, forwardRef } from "react";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className = "", ...props }, ref) {
    return (
      <input
        ref={ref}
        className={`w-full rounded-lg border border-muted/30 bg-background px-4 py-2.5 text-sm text-text placeholder:text-muted focus:border-primary focus:outline-none ${className}`}
        {...props}
      />
    );
  }
);
