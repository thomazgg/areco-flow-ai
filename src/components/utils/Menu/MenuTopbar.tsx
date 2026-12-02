
// File: src/components/utils/Menu/MenuTopbar.tsx

import {
  Check,
  ChevronDown,
  Search,
  Settings,
  User,
  Workflow,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import type { UserRole } from "@/data/automations";

import { Button } from "@/components/ui/Button";
import ThemeToggle from "@/components/utils/ThemeToggle/ThemeToggle";

// #region TYPES
interface MenuTopbarProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
}
// #endregion TYPES

// #region CONSTANTS
const profiles: {
  value: UserRole;
  label: string;
  description: string;
}[] = [
  {
    value: "analyst",
    label: "Analista",
    description: "Cria e edita rascunhos",
  },
  {
    value: "manager",
    label: "Gerente",
    description: "Pode aprovar e publicar",
  },
];
// #endregion CONSTANTS

export default function MenuTopbar({
  role,
  onRoleChange,
}: MenuTopbarProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const activeProfile = profiles.find(
    (profile) => profile.value === role,
  );

  return (
    <header className="sticky top-0 z-50 flex h-16 w-full shrink-0 items-center justify-between border-b border-gray-700 bg-base-background px-3">
      {/* BRAND */}
      <Link
        to="/dashboard"
        aria-label="Areco Flow - Página inicial"
        className="flex h-10 items-center gap-2 rounded-xl bg-brand-900 px-2 transition-transform duration-200 hover:brightness-110 active:scale-[0.97]"
      >
        <Workflow className="h-5 w-5 text-white" />
        <h1 className="sb6 text-white">Areco Flow</h1>
      </Link>

      {/* SEARCH */}
      <div className="absolute left-1/2 hidden w-full max-w-md -translate-x-1/2 sm:flex">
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

        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label="Configurações"
          title="Configurações"
        >
          <Settings className="h-5 w-5 text-text" />
        </Button>

        {/* PROFILE */}
        <div className="relative">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label="Abrir perfil"
            aria-expanded={isProfileOpen}
            aria-haspopup="true"
            title="Perfil"
            onClick={() => setIsProfileOpen((current) => !current)}
            className="gap-2"
          >
            <User className="h-5 w-5 text-text" />

            <span className="hidden text-text sm:inline">
              João Thomaz
            </span>

            <ChevronDown
              size={14}
              className={`text-gray-100 transition-transform duration-200 ${
                isProfileOpen ? "rotate-180" : ""
              }`}
            />
          </Button>

          {isProfileOpen && (
            <div
              role="menu"
              aria-label="Selecionar perfil"
              className="absolute right-0 top-full z-50 mt-2 w-64 rounded-xl border border-gray-700 bg-gray-800 p-2 shadow-xl"
            >
              <div className="border-b border-gray-700 px-3 py-2">
                <p className="r6 font-medium text-text">
                  Perfil de acesso
                </p>

                <p className="r7 mt-1 text-gray-100">
                  Selecione o usuário simulado
                </p>
              </div>

              <div className="space-y-1 pt-2">
                {profiles.map((profile) => {
                  const isSelected = role === profile.value;

                  return (
                    <button
                      key={profile.value}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      onClick={() => {
                        onRoleChange(profile.value);
                        setIsProfileOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isSelected
                          ? "bg-brand-400/10"
                          : "hover:bg-gray-700/60"
                      }`}
                    >
                      <span>
                        <span
                          className={`block r6 font-medium ${
                            isSelected
                              ? "text-brand-400"
                              : "text-text"
                          }`}
                        >
                          {profile.label}
                        </span>

                        <span className="mt-0.5 block r7 text-gray-100">
                          {profile.description}
                        </span>
                      </span>

                      {isSelected && (
                        <Check
                          size={16}
                          className="text-brand-400"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
