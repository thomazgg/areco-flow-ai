import type { LucideIcon } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/Button";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type HeaderAction = {
  label: string;
  icon?: LucideIcon;
  onClick: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass";
  disabled?: boolean;
};

interface HeaderProps {
  title?: string;
  breadcrumb?: BreadcrumbItem[];
  actions?: HeaderAction[];
}

export default function Header({
  title,
  breadcrumb,
  actions = [],
}: HeaderProps) {
  return (
    <header
      className="
        sticky top-16 z-30
        flex h-16 flex-col gap-3 px-3
        border-b border-gray-700
        bg-base-background
        sm:flex-row sm:items-center sm:justify-between
      "
    >
      {breadcrumb?.length ? (
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-2 overflow-hidden"
        >
          {breadcrumb.map((item, index) => {
            const isLast = index === breadcrumb.length - 1;

            return (
              <div
                key={`${item.label}-${index}`}
                className="flex min-w-0 items-center gap-2"
              >
                {index > 0 && (
                  <ChevronRight
                    size={14}
                    className="shrink-0 text-gray-200"
                  />
                )}

                {item.href && !isLast ? (
                  <Link
                    to={item.href}
                    className="truncate text-sm text-gray-100 transition-colors hover:text-text"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={`truncate text-sm ${
                      isLast ? "text-text" : "text-gray-100"
                    }`}
                  >
                    {item.label}
                  </span>
                )}
              </div>
            );
          })}
        </nav>
      ) : (
        <h1 className="m6 text-text">{title}</h1>
      )}

      {actions.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <Button
                key={action.label}
                type="button"
                variant={action.variant ?? "secondary"}
                size="sm"
                disabled={action.disabled}
                className="w-full sm:w-auto"
                onClick={action.onClick}
              >
                {Icon && <Icon size={18} />}
                {action.label}
              </Button>
            );
          })}
        </div>
      )}
    </header>
  );
}
