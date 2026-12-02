// File: src/components/ui/Modal.tsx

import type { LucideIcon } from "lucide-react";
import { useEffect, useId, type ReactNode } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  icon?: LucideIcon;
  children?: ReactNode;
  footer?: ReactNode;
  alertDialog?: boolean;
}

export default function Modal({
  open,
  onClose,
  title,
  description,
  icon: Icon,
  children,
  footer,
  alertDialog = false,
}: ModalProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="
        fixed inset-0 z-50 flex
        items-end justify-center
        bg-black/60 p-0 backdrop-blur-sm
        sm:items-center sm:p-4
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role={alertDialog ? "alertdialog" : "dialog"}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className="
          w-full rounded-t-2xl bg-gray-700
          p-5 shadow-2xl
          sm:max-w-md sm:rounded-xl
        "
      >
        {Icon && (
          <div className="
            mb-4 flex size-12 items-center
            justify-center rounded-lg
            bg-gray-600/50 text-text
          ">
            <Icon size={20} />
          </div>
        )}

        <h2 id={titleId} className="sb5 text-text">
          {title}
        </h2>

        {description && (
          <div
            id={descriptionId}
            className="r7 mt-2 leading-relaxed text-gray-100"
          >
            {description}
          </div>
        )}

        {children}

        {footer && (
          <div className="mt-5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
