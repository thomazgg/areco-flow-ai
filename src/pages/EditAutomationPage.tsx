
// File: src/pages/EditAutomationPage.tsx

import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Play,
  RotateCcw,
  Save,
} from "lucide-react";

import { useEffect, useState } from "react";
import {
  Link,
  useOutletContext,
  useParams,
} from "react-router-dom";

import {
  getAutomation,
  saveAutomation,
  type Automation,
  type WorkflowStep,
} from "@/data/automations";

import type { AppOutletContext } from "@/app/AppLayout";

import Header from "@/components/layout/Header";
import { Chip } from "@/components/ui/Chip";

import {
  AuditLog,
  AutomationSummary,
  NodeEditor,
  ValidationSummary,
  WorkflowCanvas,
} from "@/components/automation/edit";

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
    className: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
  },
  paused: {
    label: "Pausada",
    className: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  },
  draft: {
    label: "Rascunho",
    className: "bg-gray-700 text-gray-200 border-gray-600",
  },
};

// #endregion CONSTANTS

export default function EditAutomationPage() {
  const { id } = useParams();

  // #region CONTEXT

  const { role } = useOutletContext<AppOutletContext>();

  // #endregion CONTEXT

  // #region STATES

  const [automation, setAutomation] = useState<Automation | null>(null);
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);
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

  function updateStep(stepId: string, changes: Partial<WorkflowStep>) {
    setAutomation((current) => {
      if (!current) return current;

      return {
        ...current,
        steps: current.steps.map((step) =>
          step.id === stepId
            ? { ...step, ...changes, source: "user" }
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

    if (!stepToRemove || stepToRemove.type === "trigger") return;

    const currentIndex = automation.steps.findIndex(
      (step) => step.id === stepId,
    );

    const updatedSteps = automation.steps.filter(
      (step) => step.id !== stepId,
    );

    const nextSelected =
      updatedSteps[Math.min(currentIndex, updatedSteps.length - 1)];

    setAutomation({ ...automation, steps: updatedSteps });
    setSelectedStepId(nextSelected?.id ?? null);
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
        firstActionIndex === -1 ? current.steps.length : firstActionIndex;

      const updatedSteps = [...current.steps];
      updatedSteps.splice(insertIndex, 0, newStep);

      return { ...current, steps: updatedSteps };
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

    setAutomation((current) =>
      current ? { ...current, steps: [...current.steps, newStep] } : current,
    );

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
          className="mx-auto mb-4 text-gray-200"
        />

        <h1 className="sb2 text-text">
          Automação não encontrada
        </h1>

        <p className="r6 mt-2 text-gray-100">
          Esta automação não existe ou não está disponível.
        </p>

        <Link
          to="/dashboard"
          className="mt-5 inline-flex items-center gap-2 r6 text-gray-100 transition-colors hover:text-text"
        >
          <ArrowRight size={16} className="rotate-180" />
          Voltar ao dashboard
        </Link>
      </main>
    );
  }

  // #endregion NOT FOUND

  // #region RENDER

  const status = statusConfig[automation.status];

  const headerActions = [
    {
      label: "Salvar alterações",
      icon: Save,
      variant: "secondary" as const,
      onClick: saveDraft,
    },
    ...(automation.status === "active"
      ? [
        {
          label: "Reverter publicação",
          icon: RotateCcw,
          variant: "secondary" as const,
          onClick: revertPublication,
        },
      ]
      : [
        {
          label: "Publicar automação",
          icon: Play,
          variant: "primary" as const,
          disabled: !canPublish,
          onClick: publishAutomation,
        },
      ]),
  ];

  return (
    <>
      <Header
        breadcrumb={[
          { label: "Automações", href: "/automations" },
          { label: automation.name },
        ]}
        actions={headerActions}
      />

      <main className="mx-auto max-w-7xl space-y-6 p-4 lg:p-6">
        <section className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="sb2 tracking-tight text-text">
              {automation.name}
            </h1>

            <Chip
              size="sm"
              className={`h-7 border px-3 r7 font-medium ${status.className}`}
            >
              {status.label}
            </Chip>
          </div>

          <p className="r6 text-gray-100">
            Revise as etapas, verifique as permissões e publique sua automação.
          </p>
        </section>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-3 rounded-lg border border-emerald-400/20 bg-emerald-400/5 p-4"
          >
            <CheckCircle2
              size={18}
              className="shrink-0 text-emerald-400"
            />

            <p className="r6 text-emerald-400">
              {feedback}
            </p>
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0 space-y-4">
            <WorkflowCanvas
              automation={automation}
              selectedStepId={selectedStepId}
              onSelectStep={setSelectedStepId}
              onAddAction={addAction}
              onAddCondition={addCondition}
            />

            <ValidationSummary errors={errors} />

            <AuditLog automation={automation} />
          </div>

          <aside className="min-w-0 space-y-4">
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

        <footer className="flex items-center justify-center gap-2 border-t border-gray-700 pt-4">
          <AlertTriangle
            size={14}
            className="shrink-0 text-gray-200"
          />

          <p className="r7 text-center text-gray-200">
            Protótipo demonstrativo · Nenhuma automação real será executada.
          </p>
        </footer>
      </main>
    </>
  );

  // #endregion RENDER
}
