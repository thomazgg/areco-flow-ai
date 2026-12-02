// File: src/components/ui/Dropdown.tsx

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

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
  background: "color-mix(in srgb,var(--gray-600) 35%,transparent)",
  boxShadow: `
    0 8px 32px rgba(0,0,0,0.12),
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
  const [isPositioned, setIsPositioned] = useState(false);
  const [position, setPosition] = useState({
    top: 0,
    left: 0,
  });

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const contentId = useId();
  const shouldReduceMotion = useReducedMotion();

  const close = useCallback(() => {
    setIsOpen(false);
    setIsPositioned(false);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((previous) => !previous);
  }, []);

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const };

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const content = contentRef.current;

    if (!trigger || !content) return;

    const triggerRect = trigger.getBoundingClientRect();
    const contentWidth = content.offsetWidth;
    const contentHeight = content.offsetHeight;

    const viewportPadding = 8;

    const left = Math.max(
      viewportPadding,
      Math.min(
        triggerRect.right - contentWidth,
        window.innerWidth - contentWidth - viewportPadding
      )
    );

    const top = Math.min(
      triggerRect.bottom + 8,
      window.innerHeight - contentHeight - viewportPadding
    );

    setPosition({
      top: Math.max(viewportPadding, top),
      left,
    });

    setIsPositioned(true);
  }, []);

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  useLayoutEffect(() => {
    if (!isOpen) return;

    updatePosition();
  }, [isOpen, updatePosition]);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        !dropdownRef.current?.contains(target) &&
        !contentRef.current?.contains(target)
      ) {
        close();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, close, updatePosition]);

  return (
    <div ref={dropdownRef} className={className}>
      <div ref={triggerRef}>
        {renderTrigger({ isOpen, toggle, contentId })}
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                ref={contentRef}
                key="dropdown-content"
                id={contentId}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: -6, scale: 0.98 }
                }
                animate={{
                  opacity: isPositioned ? 1 : 0,
                  y: isPositioned ? 0 : -6,
                  scale: isPositioned ? 1 : 0.98,
                }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={transition}
                className={`${glassSurface} fixed z-9999 overflow-hidden rounded-2xl ${contentClassName}`}
                style={{
                  ...glassStyle,
                  top: position.top,
                  left: position.left,
                  visibility: isPositioned ? "visible" : "hidden",
                }}
              >
                {children({ close, contentId })}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
