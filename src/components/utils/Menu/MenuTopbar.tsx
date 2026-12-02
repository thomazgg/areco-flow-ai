// File: src/components/utils/Menu/MenuTopbar.tsx

import { Search, Settings, User, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import ThemeToggle from "@/components/utils/ThemeToggle/ThemeToggle";

export default function MenuTopbar() {
  return (
    <header
      className="
        sticky top-0 z-50
        flex h-16 w-full shrink-0 px-3
        items-center justify-between
        border-b border-gray-700 bg-base-background
      "
    >
      {/* BRAND */}
      <Link
        to="/dashboard"
        aria-label="Areco Flow - Página inicial"
        className="
          flex h-10 flex-row items-center justify-center
          gap-2 rounded-xl bg-brand-900 px-2
          transition-transform duration-200 ease-out
          hover:brightness-110 active:scale-[0.97]
        "
      >
        <Workflow className="h-5 w-5 text-white" />

        <h1 className="sb6 text-white">Areco Flow</h1>
      </Link>

      {/* SEARCH */}
      <div className="
          absolute left-1/2 -translate-x-1/2
          hidden w-full max-w-md sm:flex
        ">
        <Button
          type="button"
          variant="ghost"
          className="
              flex h-10 w-full items-center justify-between
              rounded-full border border-gray-700
              bg-gray-800 px-3
              text-gray-100 hover:bg-gray-700
            "
          aria-label="Abrir pesquisa"
          title="Pesquisar"
        >
          <span className="flex items-center gap-3">
            <Search className="h-5 w-5 shrink-0" />
            <span className="text-sm">Pesquisar...</span>
          </span>

          <kbd className="
              rounded-md bg-gray-600
              px-2 py-1 text-xs text-white
            ">
            Ctrl + K
          </kbd>
        </Button>
      </div>

      {/* ACTIONS */}
      <div className="flex shrink-0 items-center gap-1">
        <ThemeToggle />

        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label="Configurações"
          title="Configurações"
        >
          <Settings className="h-5 w-5 text-text" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label="Perfil de João Thomaz"
          title="Perfil"
        >
          <User className="h-5 w-5 text-text" />
          <span className="hidden text-text sm:inline">
            João Thomaz
          </span>
        </Button>
      </div>
    </header>
  );
}
