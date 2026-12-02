
// File: src/components/automation/edit/AutomationSummary.tsx

import {
  AlertTriangle,
  Check,
  GitBranch,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";

import type {
  Automation,
  UserRole,
} from "@/data/automations";

// #region TYPES
interface AutomationSummaryProps {
  automation: Automation;
  role: UserRole;
  canPublish: boolean;
}
// #endregion TYPES

export default function AutomationSummary({
  automation,
  role,
  canPublish,
}: AutomationSummaryProps) {
  // #region DATA
  const counts = {
    trigger: automation.steps.filter((step) => step.type === "trigger").length,
    condition: automation.steps.filter((step) => step.type === "condition").length,
    action: automation.steps.filter((step) => step.type === "action").length,
  };

  const items = [
    { label: "Gatilhos", value: counts.trigger, icon: Zap },
    { label: "Condições", value: counts.condition, icon: GitBranch },
    { label: "Ações", value: counts.action, icon: Workflow },
  ];
  // #endregion DATA

  return (
    <section className="space-y-5 rounded-lg border border-gray-700 bg-base-background p-5">
      <h2 className="sb5 text-text">
        Resumo da automação
      </h2>

      <div className="space-y-4">
        {items.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2 text-gray-100">
              <Icon size={18} className="text-gray-200" />
              <span className="r6">{label}</span>
            </div>

            <span className="sb5 tabular-nums text-text">
              {value}
            </span>
          </div>
        ))}

        <div className="flex items-center justify-between gap-3 border-t border-gray-700 pt-4">
          <span className="r6 text-gray-100">
            Permissão
          </span>

          <span
            className={`rounded-md border px-2.5 py-1 r7 font-medium ${
              role === "manager"
                ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-400"
                : "border-amber-400/20 bg-amber-400/10 text-amber-400"
            }`}
          >
            {role === "manager" ? "Gerente" : "Analista"}
          </span>
        </div>
      </div>

      <div
        className={`rounded-lg border p-3 ${
          canPublish
            ? "border-emerald-400/20 bg-emerald-400/5"
            : "border-amber-400/20 bg-amber-400/5"
        }`}
      >
        <div className="flex items-center gap-2">
          {canPublish ? (
            <Check size={18} className="text-emerald-400" />
          ) : (
            <AlertTriangle size={18} className="text-amber-400" />
          )}

          <span className="r6 font-medium text-text">
            {canPublish
              ? "Pronto para publicação"
              : "Publicação bloqueada"}
          </span>
        </div>

        <p className="r7 mt-2 leading-relaxed text-gray-100">
          {canPublish
            ? "O fluxo passou pelas validações e o usuário possui permissão."
            : "Corrija as pendências e verifique as permissões antes de publicar."}
        </p>
      </div>

      <div className="flex items-start gap-2 border-t border-gray-700 pt-4">
        <ShieldCheck
          size={18}
          className="mt-0.5 shrink-0 text-gray-200"
        />

        <p className="r7 leading-relaxed text-gray-200">
          A publicação exige confirmação explícita e gera um registro de auditoria.
        </p>
      </div>
    </section>
  );
}
