// File: src/components/automation/edit/NodeEditor.tsx

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/Button";
import type { WorkflowStep } from "@/data/automations";

import { stepTypeConfig } from "./WorkflowNode";

// #region CONSTANTS
const allowedFields = [
  "pedido.valor",
  "pedido.status",
  "pedido.responsavel",
  "pedido.filial",
];

const allowedActions = [
  {
    value: "request_approval",
    label: "Solicitar aprovação do gerente",
  },
  {
    value: "internal_notification",
    label: "Enviar notificação interna",
  },
  {
    value: "update_field",
    label: "Atualizar campo permitido",
  },
];
// #endregion CONSTANTS

// #region TYPES
interface NodeEditorProps {
  step: WorkflowStep | undefined;
  onUpdate: (id: string, changes: Partial<WorkflowStep>) => void;
  onRemove: (id: string) => void;
}
// #endregion TYPES

export default function NodeEditor({
  step,
  onUpdate,
  onRemove,
}: NodeEditorProps) {
  const fieldClassName =
    "w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-3 r6 text-text outline-none transition-colors hover:border-gray-500 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/10";

  const labelClassName = "r6 font-medium text-gray-100";

  return (
    <section className="space-y-5 rounded-lg border border-gray-700 bg-base-background p-5">
      <header>
        <h2 className="sb5 text-text">
          Editar etapa
        </h2>

        <p className="r7 mt-1 text-gray-100">
          Configure os parâmetros da etapa selecionada.
        </p>
      </header>

      {!step ? (
        <div className="rounded-lg border border-dashed border-gray-600 bg-gray-800/30 p-6 text-center">
          <p className="r6 text-gray-100">
            Selecione uma etapa do fluxo para editar.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div>
            <span className="r7 font-medium uppercase tracking-wider text-gray-200">
              {stepTypeConfig[step.type].label}
            </span>

            <h3 className="sb5 mt-1 text-text">
              {step.title}
            </h3>
          </div>

          {step.type === "trigger" && (
            <div className="rounded-lg border border-brand-400/20 bg-brand-400/5 p-3">
              <p className="r6 leading-relaxed text-gray-100">
                {step.description}
              </p>
            </div>
          )}

          {step.type === "condition" && (
            <>
              <div className="space-y-2">
                <label htmlFor="condition-field" className={labelClassName}>
                  Campo
                </label>

                <select
                  id="condition-field"
                  value={step.field ?? ""}
                  onChange={(event) =>
                    onUpdate(step.id, {
                      field: event.target.value,
                    })
                  }
                  className={fieldClassName}
                >
                  <option value="">Selecione um campo</option>

                  {allowedFields.map((field) => (
                    <option key={field} value={field}>
                      {field}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="condition-operator" className={labelClassName}>
                  Operador
                </label>

                <select
                  id="condition-operator"
                  value={step.operator ?? "greater_than"}
                  onChange={(event) =>
                    onUpdate(step.id, {
                      operator: event.target.value,
                    })
                  }
                  className={fieldClassName}
                >
                  <option value="greater_than">Maior que</option>
                  <option value="less_than">Menor que</option>
                  <option value="equals">Igual a</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="condition-value" className={labelClassName}>
                  Valor
                </label>

                <input
                  id="condition-value"
                  type="text"
                  value={step.value ?? ""}
                  onChange={(event) =>
                    onUpdate(step.id, {
                      value: event.target.value,
                    })
                  }
                  placeholder="Ex.: 5000"
                  className={`${fieldClassName} placeholder:text-gray-400`}
                />
              </div>
            </>
          )}

          {step.type === "action" && (
            <div className="space-y-2">
              <label htmlFor="step-action" className={labelClassName}>
                Ação disponível
              </label>

              <select
                id="step-action"
                value={step.action ?? ""}
                onChange={(event) => {
                  const action = allowedActions.find(
                    (item) => item.value === event.target.value,
                  );

                  onUpdate(step.id, {
                    action: event.target.value,
                    title: action?.label ?? "Ação não configurada",
                    description: action?.label ?? "",
                  });
                }}
                className={fieldClassName}
              >
                <option value="">Selecione uma ação</option>

                {allowedActions.map((action) => (
                  <option key={action.value} value={action.value}>
                    {action.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {step.type !== "trigger" && (
            <div className="border-t border-gray-700 pt-4">
              <Button
                type="button"
                size="sm"
                variant="glass"
                onClick={() => onRemove(step.id)}
                className="text-red-400 hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-300"
              >
                <Trash2 size={16} />
                Remover etapa
              </Button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
