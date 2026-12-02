// File: src/components/automation/ValidationSummary.tsx

import {
    AlertTriangle,
    CheckCircle2,
    ShieldCheck,
} from "lucide-react";

import type { UserRole } from "@/data/automations";

interface ValidationSummaryProps {
  errors: string[];
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export default function ValidationSummary({
  errors,
  role,
  onRoleChange,
}: ValidationSummaryProps) {
  const isValid = errors.length === 0;

  return (
    <section className="space-y-5 border border-gray-200 bg-base-background p-5">
      <header className="flex items-center gap-2">
        <ShieldCheck size={19} className="text-gray-500" />

        <h2 className="sb5 text-base-text">
          Revisão e validação
        </h2>
      </header>

      <div className="space-y-3">
        {isValid ? (
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 size={18} />

            <span className="r6 font-medium">
              Todas as etapas passaram pela validação.
            </span>
          </div>
        ) : (
          errors.map((error) => (
            <div
              key={error}
              className="flex items-start gap-2 text-red-600"
            >
              <AlertTriangle
                size={18}
                className="mt-0.5 shrink-0"
              />

              <p className="r6">{error}</p>
            </div>
          ))
        )}
      </div>

      <div className="space-y-2 border-t border-gray-200 pt-4">
        <label
          htmlFor="simulated-role"
          className="r6 font-medium text-gray-600"
        >
          Usuário simulado para esta revisão
        </label>

        <select
          id="simulated-role"
          value={role}
          onChange={(event) =>
            onRoleChange(event.target.value as UserRole)
          }
          className="w-full border border-gray-200 bg-base-background px-3 py-3 r6 text-base-text outline-none focus:border-brand-500"
        >
          <option value="analyst">
            Analista — cria e edita rascunhos
          </option>

          <option value="manager">
            Gerente — pode aprovar e publicar
          </option>
        </select>

        <p className="r7 leading-relaxed text-gray-400">
          A publicação exige o papel de gerente e nenhuma pendência bloqueadora.
        </p>

        {role === "analyst" && (
          <div className="flex items-start gap-2 bg-amber-50 p-3 text-amber-700">
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />

            <p className="r7">
              A publicação está bloqueada porque o usuário atual é um analista.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
