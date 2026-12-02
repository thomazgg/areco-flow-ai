// File: src/components/ui/Dropdown.tsx

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import React, { useEffect, useId, useRef, useState } from "react";

interface DropdownProps {
  renderTrigger: (props: {
    isOpen: boolean;
    toggle: () => void;
    contentId: string;
  }) => React.ReactNode;
  children: (props: {
    close: () => void;
    contentId: string;
  }) => React.ReactNode;
  contentClassName?: string;
  className?: string;
  onOpenChange?: (isOpen: boolean) => void;
}

const glassSurface = `
  border
  [border-color:color-mix(in_srgb,var(--base-text)_14%,transparent)]
  text-text
  backdrop-blur-2xl backdrop-saturate-150
  shadow-[0_8px_32px_rgba(0,0,0,0.12)]
`;

const glassStyle = {
  background: "color-mix(in srgb, var(--gray-600) 35%, transparent)",
  boxShadow: `
    0 8px 32px rgba(0, 0, 0, 0.12),
    inset 0 1px 0 rgb(var(--base-white) / 0.15)
  `,
};

export default function Dropdown({
  renderTrigger,
  children,
  contentClassName = "",
  className = "",
  onOpenChange,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const contentId = useId();
  const shouldReduceMotion = useReducedMotion();

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const };

  const close = () => setIsOpen(false);

  const toggle = () => setIsOpen((previous) => !previous);

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        close();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      {renderTrigger({ isOpen, toggle, contentId })}

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="dropdown-content"
            id={contentId}
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: -6, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={transition}
            className={`${glassSurface} absolute z-50 overflow-hidden rounded-2xl ${contentClassName}`}
            style={glassStyle}
          >
            {children({ close, contentId })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
