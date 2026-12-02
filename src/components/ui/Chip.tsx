// File: src/components/ui/Chip.tsx

import type { HTMLAttributes } from "react";
import { forwardRef } from "react";

import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const chipVariants = cva(
  'inline-flex items-center justify-center rounded-full whitespace-nowrap bg-background text-text',
  {
    variants: {
      size: {
        sm: 'h-10 px-3 m6',
        md: 'h-10 md:h-12 px-3 md:px-4 m5',
        lg: 'h-[60px] px-4 m4',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

interface ChipProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof chipVariants> { }

const Chip = forwardRef<HTMLSpanElement, ChipProps>(({ size, className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cn(chipVariants({ size }), className)}
      {...props}
    />
  )
})

// Add displayName to assist with debugging
Chip.displayName = 'Chip';

export { Chip };
