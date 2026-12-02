
import { Check, ChevronDown, User } from "lucide-react";

import type { UserRole } from "@/data/automations";

import { Button } from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";

// #region TYPES
interface ProfileToggleProps {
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

export default function ProfileToggle({
  role,
  onRoleChange,
}: ProfileToggleProps) {
  return (
    <Dropdown
      contentClassName="w-64"
      renderTrigger={({ isOpen, toggle, contentId }) => (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label="Abrir perfil"
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-controls={contentId}
          title="Perfil"
          onClick={toggle}
          className="gap-2"
        >
          <User className="h-5 w-5 text-text" />

          <span className="hidden text-text sm:inline">
            João Thomaz
          </span>

          <ChevronDown
            size={14}
            className={`text-gray-100 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </Button>
      )}
    >
      {({ close }) => (
        <div
          role="menu"
          aria-label="Selecionar perfil"
          className="rounded-lg bg-gray-800 p-2"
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
                    close();
                  }}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left transition-colors ${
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
    </Dropdown>
  );
}
