// File: src/components/utils/Menu/MenuTopbar.tsx

import {
  PanelLeftClose,
  PanelLeftOpen,
  Search
} from "lucide-react";
import { Link } from "react-router-dom";

import type { UserRole } from "@/data/automations";

import { Button } from "@/components/ui/Button";
import ProfileToggle from "@/components/utils/ProfileToggle/ProfileToggle";
import ThemeToggle from "@/components/utils/ThemeToggle/ThemeToggle";

interface MenuTopbarProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
  mobileMenuOpen: boolean;
  onMobileMenuToggle: () => void;
}

export default function MenuTopbar({
  role,
  onRoleChange,
  mobileMenuOpen,
  onMobileMenuToggle,
}: MenuTopbarProps) {
  return (
    <header className="sticky top-0 z-50 flex h-16 w-full shrink-0 items-center justify-between border-b border-gray-700 bg-base-background px-3">
      {/* LEFT */}
      <div className="flex min-w-0 items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onMobileMenuToggle}
          aria-label={
            mobileMenuOpen ? "Fechar menu" : "Abrir menu"
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-sidebar"
          className="shrink-0 lg:hidden"
        >
          {mobileMenuOpen ? (
            <PanelLeftClose size={19} />
          ) : (
            <PanelLeftOpen size={19} />
          )}
        </Button>

        <Link
          to="/dashboard"
          aria-label="Areco Flow - Página inicial"
          className="flex h-10 shrink-0 items-center gap-2"
        >
          <span className="text-sm font-semibold tracking-wide">
            ARECO <span className="text-brand-400">FLOW AI</span>
          </span>
        </Link>
      </div>

      {/* SEARCH */}
      <div className="absolute left-1/2 hidden w-full max-w-md -translate-x-1/2 lg:flex">
        <Button
          type="button"
          variant="ghost"
          className="flex h-10 w-full items-center justify-between rounded-full border border-gray-700 bg-gray-800 px-3 text-gray-100 hover:bg-gray-700"
          aria-label="Abrir pesquisa"
          title="Pesquisar"
        >
          <span className="flex items-center gap-3">
            <Search className="h-5 w-5 shrink-0" />
            <span className="text-sm">Pesquisar...</span>
          </span>

          <kbd className="rounded-md bg-gray-600 px-2 py-1 text-xs text-white">
            Ctrl + K
          </kbd>
        </Button>
      </div>

      {/* ACTIONS */}
      <div className="flex shrink-0 items-center gap-1">
        <ThemeToggle />

        <ProfileToggle role={role} onRoleChange={onRoleChange} />
      </div>
    </header>
  );
}
