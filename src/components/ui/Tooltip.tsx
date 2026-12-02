
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { createPortal } from "react-dom";

export interface TooltipProps {
  label: string;
  shortcut?: string[];
  anchorRef: React.RefObject<HTMLElement | null>;
  open: boolean;
}

interface TooltipPosition {
  top: number;
  left: number;
  placement: "top" | "bottom" | "left" | "right";
}

const TOOLTIP_SPACING = 4;
const VIEWPORT_PADDING = 8;

interface KeyboardShortcutProps {
  keys: string[];
}

function KeyboardShortcut({ keys }: KeyboardShortcutProps) {
  return (
    <span className="inline-flex items-center gap-1">
      {keys.map((key) => (
        <kbd
          key={key}
          className="
            rounded-full px-2 py-1 r7
            bg-gray-500 text-text
          "
        >
          {key}
        </kbd>
      ))}
    </span>
  );
}

export default function Tooltip({
  label,
  shortcut,
  anchorRef,
  open,
}: TooltipProps) {
  const tooltipRef = useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState<TooltipPosition | null>(null);

  const updatePosition = useCallback(() => {
    const anchor = anchorRef.current;
    const tooltip = tooltipRef.current;

    if (!anchor || !tooltip) return;

    const rect = anchor.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();

    const width = tooltipRect.width;
    const height = tooltipRect.height;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const fits = {
      bottom:
        window.innerHeight - rect.bottom >= height + TOOLTIP_SPACING &&
        centerX - width / 2 >= VIEWPORT_PADDING &&
        centerX + width / 2 <= window.innerWidth - VIEWPORT_PADDING,

      top:
        rect.top >= height + TOOLTIP_SPACING &&
        centerX - width / 2 >= VIEWPORT_PADDING &&
        centerX + width / 2 <= window.innerWidth - VIEWPORT_PADDING,

      right:
        window.innerWidth - rect.right >= width + TOOLTIP_SPACING &&
        centerY - height / 2 >= VIEWPORT_PADDING &&
        centerY + height / 2 <= window.innerHeight - VIEWPORT_PADDING,

      left:
        rect.left >= width + TOOLTIP_SPACING &&
        centerY - height / 2 >= VIEWPORT_PADDING &&
        centerY + height / 2 <= window.innerHeight - VIEWPORT_PADDING,
    };

    const placement: TooltipPosition["placement"] =
      (["bottom", "top", "right", "left"] as const).find(
        (side) => fits[side]
      ) ?? "bottom";

    const positions: Record<
      TooltipPosition["placement"],
      { top: number; left: number }
    > = {
      bottom: {
        top: rect.bottom + TOOLTIP_SPACING,
        left: centerX,
      },
      top: {
        top: rect.top - TOOLTIP_SPACING,
        left: centerX,
      },
      right: {
        top: centerY,
        left: rect.right + TOOLTIP_SPACING,
      },
      left: {
        top: centerY,
        left: rect.left - TOOLTIP_SPACING,
      },
    };

    setPosition({
      ...positions[placement],
      placement,
    });
  }, [anchorRef]);

  useLayoutEffect(() => {
    if (!open) {
      setPosition(null);
      return;
    }

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={tooltipRef}
      role="tooltip"
      style={{
        position: "fixed",
        top: position?.top ?? 0,
        left: position?.left ?? 0,
        transform: position
          ? {
              bottom: "translate(-50%, 0)",
              top: "translate(-50%, -100%)",
              right: "translate(0, -50%)",
              left: "translate(-100%, -50%)",
            }[position.placement]
          : "none",
        visibility: position ? "visible" : "hidden",
      }}
      className="
        pointer-events-none z-9999
        flex items-center gap-1.5
        whitespace-nowrap rounded-full
        bg-gray-600 px-2.5 py-1
        shadow-lg
      "
    >
      <span className="sb7 text-text">
        {label}
      </span>

      {shortcut && <KeyboardShortcut keys={shortcut} />}
    </div>,
    document.body
  );
}
