// File: src/components/layout/Header.tsx

import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/Button";

type HeaderAction = {
  label: string;
  icon?: LucideIcon;
  onClick: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass";
  disabled?: boolean;
};

interface HeaderProps {
  title: string;
  actions?: HeaderAction[];
}

export default function Header({
  title,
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
      <h1 className="m6 text-text">
        {title}
      </h1>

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
                className="w-full rounded-lg sm:w-auto"
                onClick={action.onClick}
              >
                {Icon && <Icon size={15} />}
                {action.label}
              </Button>
            );
          })}
        </div>
      )}
    </header>
  );
}
