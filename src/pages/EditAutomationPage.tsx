// File: src/pages/EditAutomationPage.tsx

import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  Play,
  Save
} from "lucide-react";

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  getAutomation,
  saveAutomation,
  type Automation,
  type UserRole,
  type WorkflowStep,
} from "@/data/automations";

import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

import AuditLog from "@/components/automation/AuditLog";
import AutomationSummary from "@/components/automation/AutomationSummary";
import NodeEditor from "@/components/automation/NodeEditor";
import ValidationSummary from "@/components/automation/ValidationSummary";
import WorkflowCanvas from "@/components/automation/WorkflowCanvas";

// #region CONSTANTS

const allowedFields = [
  "pedido.valor",
  "pedido.status",
  "pedido.responsavel",
  "pedido.filial",
];

const allowedActions = [
  "request_approval",
  "internal_notification",
  "update_field",
];

const statusConfig = {
  active: {
    label: "Ativa",
    className: "bg-emerald-50 text-emerald-700",
  },
  paused: {
    label: "Pausada",
    className: "bg-amber-50 text-amber-700",
  },
  draft: {
    label: "Rascunho",
    className: "bg-gray-100 text-gray-600",
  },
};

// #endregion CONSTANTS

export default function EditAutomationPage() {
  const { id } = useParams();

  // #region STATES

  const [automation, setAutomation] = useState<Automation | null>(null);
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);
  const [role, setRole] = useState<UserRole>("analyst");
  const [feedback, setFeedback] = useState("");

  // #endregion STATES

  // #region EFFECTS

  useEffect(() => {
    if (!id) {
      setAutomation(null);
      return;
    }

    const result = getAutomation(id);

    setAutomation(result ?? null);
    setSelectedStepId(result?.steps[0]?.id ?? null);
    setFeedback("");
  }, [id]);

  // #endregion EFFECTS

  // #region DERIVED STATE

  const selectedStep = automation?.steps.find(
    (step) => step.id === selectedStepId,
  );

  const hasTrigger =
    automation?.steps.some((step) => step.type === "trigger") ?? false;

  const errors: string[] = [];

  if (automation) {
    const triggers = automation.steps.filter(
      (step) => step.type === "trigger",
    );

    if (triggers.length === 0) {
      errors.push("O fluxo precisa ter um gatilho inicial.");
    }

    if (triggers.length > 1) {
      errors.push("O fluxo deve possuir apenas um gatilho inicial.");
    }

    if (triggers.length === 1 && automation.steps[0]?.type !== "trigger") {
      errors.push("O gatilho precisa ser a primeira etapa do fluxo.");
    }

    if (automation.steps.length < 2) {
      errors.push("Adicione pelo menos uma etapa após o gatilho.");
    }

    automation.steps.forEach((step) => {
      if (step.type === "condition") {
        if (!step.field || !allowedFields.includes(step.field)) {
          errors.push(`Campo inválido na etapa "${step.title}".`);
        }

        if (!step.value?.trim()) {
          errors.push(`Informe um valor na etapa "${step.title}".`);
        }

        if (
          !step.operator ||
          !["greater_than", "less_than", "equals"].includes(step.operator)
        ) {
          errors.push(`Operador inválido na etapa "${step.title}".`);
        }
      }

      if (step.type === "action") {
        if (!step.action || !allowedActions.includes(step.action)) {
          errors.push(`Ação inválida na etapa "${step.title}".`);
        }
      }
    });
  }

  const canPublish =
    errors.length === 0 &&
    role === "manager" &&
    automation?.status !== "active";

  // #endregion DERIVED STATE

  // #region STEP OPERATIONS

  function updateStep(
    stepId: string,
    changes: Partial<WorkflowStep>,
  ) {
    setAutomation((current) => {
      if (!current) return current;

      return {
        ...current,
        steps: current.steps.map((step) =>
          step.id === stepId
            ? {
              ...step,
              ...changes,
              source: "user",
            }
            : step,
        ),
      };
    });

    setFeedback("");
  }

  function removeStep(stepId: string) {
    if (!automation) return;

    const stepToRemove = automation.steps.find(
      (step) => step.id === stepId,
    );

    // O gatilho inicial é obrigatório.
    if (!stepToRemove || stepToRemove.type === "trigger") return;

    const currentIndex = automation.steps.findIndex(
      (step) => step.id === stepId,
    );

    const updatedSteps = automation.steps.filter(
      (step) => step.id !== stepId,
    );

    const nextSelected =
      updatedSteps[Math.min(currentIndex, updatedSteps.length - 1)];

    setAutomation({
      ...automation,
      steps: updatedSteps,
    });

    setSelectedStepId(nextSelected?.id ?? null);
    setFeedback("");
  }

  function addTrigger() {
    if (!automation || hasTrigger) return;

    const newStep: WorkflowStep = {
      id: crypto.randomUUID(),
      type: "trigger",
      title: "Novo pedido criado",
      description: "Inicia quando um novo pedido é registrado.",
      source: "user",
    };

    setAutomation((current) => {
      if (!current) return current;

      return {
        ...current,
        steps: [newStep, ...current.steps],
      };
    });

    setSelectedStepId(newStep.id);
    setFeedback("");
  }

  function addCondition() {
    if (!automation) return;

    const newStep: WorkflowStep = {
      id: crypto.randomUUID(),
      type: "condition",
      title: "Verificar valor do pedido",
      description: "Verifica se o valor do pedido atende à condição.",
      field: "pedido.valor",
      operator: "greater_than",
      value: "5000",
      source: "user",
    };

    setAutomation((current) => {
      if (!current) return current;

      const firstActionIndex = current.steps.findIndex(
        (step) => step.type === "action",
      );

      const insertIndex =
        firstActionIndex === -1
          ? current.steps.length
          : firstActionIndex;

      const updatedSteps = [...current.steps];

      updatedSteps.splice(insertIndex, 0, newStep);

      return {
        ...current,
        steps: updatedSteps,
      };
    });

    setSelectedStepId(newStep.id);
    setFeedback("");
  }

  function addAction() {
    if (!automation) return;

    const newStep: WorkflowStep = {
      id: crypto.randomUUID(),
      type: "action",
      title: "Enviar notificação interna",
      description: "Notifica os responsáveis pelo processo.",
      action: "internal_notification",
      source: "user",
    };

    setAutomation((current) => {
      if (!current) return current;

      return {
        ...current,
        steps: [...current.steps, newStep],
      };
    });

    setSelectedStepId(newStep.id);
    setFeedback("");
  }

  // #endregion STEP OPERATIONS

  // #region AUTOMATION OPERATIONS

  function saveDraft() {
    if (!automation) return;

    const now = new Date().toISOString();

    const updated: Automation = {
      ...automation,
      updatedAt: now,
      auditEvents: [
        ...automation.auditEvents,
        {
          id: crypto.randomUUID(),
          action: "edited",
          actor: role === "manager" ? "Gerente" : "João Developer",
          timestamp: now,
          summary: "Alterações salvas no rascunho.",
        },
      ],
    };

    saveAutomation(updated);
    setAutomation(updated);
    setFeedback("Alterações salvas com sucesso.");
  }

  function publishAutomation() {
    if (!automation || !canPublish) return;

    const confirmed = window.confirm(
      "Deseja realmente publicar esta automação? Ela será marcada como ativa no protótipo.",
    );

    if (!confirmed) return;

    const now = new Date().toISOString();

    const updated: Automation = {
      ...automation,
      status: "active",
      updatedAt: now,
      auditEvents: [
        ...automation.auditEvents,
        {
          id: crypto.randomUUID(),
          action: "published",
          actor: "Gerente",
          timestamp: now,
          summary: "Automação publicada após revisão e confirmação.",
        },
      ],
    };

    saveAutomation(updated);
    setAutomation(updated);
    setFeedback("Automação publicada com sucesso.");
  }

  function revertPublication() {
    if (!automation || automation.status !== "active") return;

    const confirmed = window.confirm(
      "Deseja reverter a publicação e voltar esta automação para rascunho?",
    );

    if (!confirmed) return;

    const now = new Date().toISOString();

    const updated: Automation = {
      ...automation,
      status: "draft",
      updatedAt: now,
      auditEvents: [
        ...automation.auditEvents,
        {
          id: crypto.randomUUID(),
          action: "reverted",
          actor: "Gerente",
          timestamp: now,
          summary: "Publicação revertida para rascunho.",
        },
      ],
    };

    saveAutomation(updated);
    setAutomation(updated);
    setFeedback("Publicação revertida para rascunho.");
  }

  // #endregion AUTOMATION OPERATIONS

  // #region NOT FOUND

  if (!automation) {
    return (
      <main className="mx-auto max-w-3xl p-10 text-center">
        <CircleAlert
          size={32}
          className="mx-auto mb-4 text-gray-400"
        />

        <h1 className="h3 font-semibold text-base-text">
          Automação não encontrada
        </h1>

        <p className="r6 mt-2 text-gray-500">
          Esta automação não existe ou não está disponível.
        </p>

        <Link
          to="/dashboard"
          className="mt-5 inline-flex items-center gap-2 r6 font-medium text-brand-700 hover:text-brand-800"
        >
          <ArrowLeft size={16} />
          Voltar ao dashboard
        </Link>
      </main>
    );
  }

  // #endregion NOT FOUND

  // #region RENDER

  const status = statusConfig[automation.status];

  return (
    <main className="mx-auto max-w-7xl space-y-7 p-6 lg:p-10">

      {/* HEADER */}
      <header className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div>
          <Link
            to="/dashboard"
            className="mb-5 inline-flex items-center gap-2 r6 text-gray-500 transition-colors hover:text-base-text"
          >
            <ArrowLeft size={16} />
            Voltar ao dashboard
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="h2 font-semibold tracking-tight text-base-text">
              {automation.name}
            </h1>

            <Chip
              size="sm"
              className={`h-7 px-3 r7 font-medium ${status.className}`}
            >
              {status.label}
            </Chip>
          </div>

          <p className="r6 mt-2 text-gray-500">
            Revise as etapas, verifique as permissões e publique sua automação.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={saveDraft}
          >
            <Save size={16} />
            Salvar alterações
          </Button>

          {automation.status === "active" ? (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={revertPublication}
            >
              Reverter publicação
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="primary"
              disabled={!canPublish}
              onClick={publishAutomation}
            >
              <Play size={16} />
              Publicar automação
            </Button>
          )}
        </div>
      </header>

      {/* FEEDBACK */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center gap-3 border border-emerald-200 bg-emerald-50 p-4"
        >
          <CheckCircle2
            size={18}
            className="shrink-0 text-emerald-700"
          />

          <p className="r6 text-emerald-700">
            {feedback}
          </p>
        </div>
      )}

      {/* CONTENT */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">

        {/* LEFT COLUMN */}
        <div className="space-y-5">

          <WorkflowCanvas
            automation={automation}
            selectedStepId={selectedStepId}
            onSelectStep={setSelectedStepId}
            onAddAction={addAction}
            onAddCondition={addCondition}
          />

          <ValidationSummary
            errors={errors}
            role={role}
            onRoleChange={setRole}
          />

          <AuditLog automation={automation} />

        </div>

        {/* RIGHT COLUMN */}
        <aside className="space-y-5">

          <NodeEditor
            step={selectedStep}
            onUpdate={updateStep}
            onRemove={removeStep}
          />

          <AutomationSummary
            automation={automation}
            role={role}
            canPublish={canPublish}
          />

        </aside>
      </div>

      {/* FOOTER */}
      <footer className="flex items-center justify-center gap-2 border-t border-gray-200 pt-5">
        <AlertTriangle size={14} className="text-gray-400" />

        <p className="r7 text-center text-gray-400">
          Protótipo demonstrativo · Nenhuma automação real será executada.
        </p>
      </footer>

    </main>
  );

  // #endregion RENDER
}
