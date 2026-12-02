// File: src/components/ui/Input.tsx

import type { InputHTMLAttributes } from "react";
import { forwardRef } from "react";

import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  [
    "w-full rounded-full",
    "border border-gray-600",
    "bg-gray-800 text-text",
    "placeholder:text-gray-300",
    "outline-none",
    "transition-all duration-200",
    "focus:border-brand-500",
    "focus:ring-2 focus:ring-brand-500/20",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      size: {
        sm: "h-10 px-2.5 m6",
        md: "h-12 px-3 m5",
        lg: "h-[60px] px-4 m4",
      },
    },

    defaultVariants: {
      size: "md",
    },
  }
);

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ size, className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(inputVariants({ size, className }))}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input, inputVariants };

