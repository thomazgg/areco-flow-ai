// File: src/components/automation/AutomationSummary.tsx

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

interface AutomationSummaryProps {
  automation: Automation;
  role: UserRole;
  canPublish: boolean;
}

export default function AutomationSummary({
  automation,
  role,
  canPublish,
}: AutomationSummaryProps) {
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

  return (
    <section className="space-y-5 border border-gray-200 bg-base-background p-5">
      <h2 className="sb5 text-base-text">
        Resumo da automação
      </h2>

      <div className="space-y-4">
        {items.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2 text-gray-500">
              <Icon size={16} />

              <span className="r6">{label}</span>
            </div>

            <span className="sb5 tabular-nums text-base-text">
              {value}
            </span>
          </div>
        ))}

        <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-4">
          <span className="r6 text-gray-500">
            Permissão
          </span>

          <span
            className={`r6 font-medium ${
              role === "manager"
                ? "text-emerald-700"
                : "text-amber-700"
            }`}
          >
            {role === "manager" ? "Gerente" : "Analista"}
          </span>
        </div>
      </div>

      <div className="bg-gray-100 p-3">
        <div className="flex items-center gap-2">
          {canPublish ? (
            <Check size={16} className="text-emerald-700" />
          ) : (
            <AlertTriangle size={16} className="text-amber-600" />
          )}

          <span className="r6 font-medium text-base-text">
            {canPublish
              ? "Pronto para publicação"
              : "Publicação bloqueada"}
          </span>
        </div>

        <p className="r7 mt-2 leading-relaxed text-gray-500">
          {canPublish
            ? "O fluxo passou pelas validações e o usuário possui permissão."
            : "Corrija as pendências e verifique as permissões antes de publicar."}
        </p>
      </div>

      <div className="flex items-start gap-2 border-t border-gray-200 pt-4">
        <ShieldCheck size={16} className="mt-0.5 shrink-0 text-gray-400" />

        <p className="r7 leading-relaxed text-gray-400">
          A publicação exige confirmação explícita e gera um registro de auditoria.
        </p>
      </div>
    </section>
  );
}
