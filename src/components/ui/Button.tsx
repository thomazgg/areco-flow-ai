// File: src/components/ui/Button.tsx

import type {
  ButtonHTMLAttributes,
  FocusEvent,
  PointerEvent,
} from "react";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";

import Tooltip from "@/components/ui/Tooltip";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "rounded-full cursor-pointer",
    "transition-all duration-200",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "bg-brand-800 hover:bg-brand-900 text-white",
          "transition-transform duration-200 ease-out",
          "active:scale-[0.97]",
        ].join(" "),
        secondary: [
          "bg-gray-600 hover:bg-gray-500 text-text",
          "transition-transform duration-200 ease-out",
          "active:scale-[0.97]",
        ].join(" "),
        outline: [
          "bg-transparent border border-gray-600",
          "hover:bg-gray-600 text-text",
          "transition-transform duration-200 ease-out",
          "active:scale-[0.97]",
        ].join(" "),
        ghost: [
          "bg-transparent hover:bg-gray-600",
          "data-[state=open]:bg-transparent text-text",
          "transition-transform duration-200 ease-out",
          "active:scale-[0.97]",
        ].join(" "),
        glass: [
          "relative overflow-hidden",
          "border [border-color:color-mix(in_srgb,var(--base-text)_14%,transparent)]",
          "bg-[color-mix(in_srgb,var(--gray-600)_35%,transparent)]",
          "text-text",
          "backdrop-blur-2xl backdrop-saturate-150",
          "shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgb(var(--base-white)_/_0.15)]",
          "transition-transform duration-200 ease-out",
          "hover:scale-[var(--hover-scale,1.01)]",
          "active:scale-[0.97]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text/30",
        ].join(" "),
      },
      size: {
        sm: "h-10 min-w-10 px-2.5 m6",
        md: "h-12 min-w-12 px-3 m5",
        lg: "h-[60px] min-w-[60px] px-4 m4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

interface ButtonTooltip {
  label: string;
  shortcut?: string[];
}

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  tooltip?: ButtonTooltip;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      size,
      variant,
      className,
      onPointerEnter,
      onPointerLeave,
      onFocus,
      onBlur,
      tooltip,
      children,
      ...props
    },
    forwardedRef
  ) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [tooltipVisible, setTooltipVisible] = useState(false);

    useImperativeHandle(
      forwardedRef,
      () => buttonRef.current as HTMLButtonElement
    );

    const handlePointerEnter = (
      event: PointerEvent<HTMLButtonElement>
    ) => {
      if (variant === "glass") {
        const width = event.currentTarget.offsetWidth;
        const intensity = Math.min(0.05, Math.max(0.005, 6 / width));

        event.currentTarget.style.setProperty(
          "--hover-scale",
          String(1 + intensity)
        );
      }

      setTooltipVisible(true);
      onPointerEnter?.(event);
    };

    const handlePointerLeave = (
      event: PointerEvent<HTMLButtonElement>
    ) => {
      setTooltipVisible(false);
      onPointerLeave?.(event);
    };

    const handleFocus = (event: FocusEvent<HTMLButtonElement>) => {
      setTooltipVisible(true);
      onFocus?.(event);
    };

    const handleBlur = (event: FocusEvent<HTMLButtonElement>) => {
      setTooltipVisible(false);
      onBlur?.(event);
    };

    return (
      <>
        <button
          ref={buttonRef}
          className={cn(buttonVariants({ size, variant, className }))}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        >
          {children}
        </button>

        {tooltip && (
          <Tooltip
            label={tooltip.label}
            shortcut={tooltip.shortcut}
            anchorRef={buttonRef}
            open={tooltipVisible}
          />
        )}
      </>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
