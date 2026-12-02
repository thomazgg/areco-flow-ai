// File: src/pages/CreateAutomationPage.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  createAutomation,
  type WorkflowStep,
} from "@/data/automations";

import AIPrompt from "@/components/automation/create/AIPrompt";
import GenerationFeedback, {
  type GenerationStatus,
} from "@/components/automation/create/GenerationFeedback";

import AIGuide from "@/components/automation/create/AIGuide";
import PromptExamples from "@/components/automation/create/PromptExamples";
import Header from "@/components/layout/Header";

type ConditionOperator = "greater_than" | "less_than" | "equals";

export default function CreateAutomationPage() {
  const navigate = useNavigate();

  const [prompt, setPrompt] = useState("");
  const [status, setStatus] = useState<GenerationStatus>("idle");
  const [error, setError] = useState("");

  // #region GENERATION

  async function generateAutomation() {
    if (!prompt.trim() || status === "loading") return;

    setStatus("loading");
    setError("");

    await new Promise((resolve) => window.setTimeout(resolve, 1200));

    const normalizedPrompt = normalizePrompt(prompt);

    // #region RESOURCE VALIDATION

    if (!normalizedPrompt.includes("pedido")) {
      handleGenerationError(
        "Não identificamos recursos compatíveis. Atualmente, o protótipo trabalha com pedidos, seus campos e as ações disponíveis no catálogo fictício.",
      );
      return;
    }

    // #endregion RESOURCE VALIDATION

    // #region ACTION DETECTION

    const hasApproval = [
      "aprovacao",
      "aprovar",
      "solicitar aprovacao",
    ].some((term) => normalizedPrompt.includes(term));

    const hasNotification = [
      "notifique",
      "notificacao",
      "notificar",
      "avisar",
      "alertar",
    ].some((term) => normalizedPrompt.includes(term));

    if (!hasApproval && !hasNotification) {
      handleGenerationError(
        "Não identificamos uma ação compatível. Experimente solicitar uma aprovação ou uma notificação interna.",
      );
      return;
    }

    // #endregion ACTION DETECTION

    // #region TRIGGER DETECTION

    const isUpdated = [
      "atualizado",
      "atualizada",
      "alterado",
      "alterada",
      "mudar de status",
      "mudou de status",
      "mudanca de status",
    ].some((term) => normalizedPrompt.includes(term));

    const trigger: WorkflowStep = {
      id: crypto.randomUUID(),
      type: "trigger",
      title: isUpdated
        ? "Pedido atualizado"
        : "Novo pedido criado",
      description: isUpdated
        ? "Inicia quando um pedido existente é atualizado."
        : "Inicia quando um novo pedido é registrado.",
      source: "ai",
    };

    // #endregion TRIGGER DETECTION

    // #region CONDITION DETECTION

    const valueMatch = normalizedPrompt.match(
      /(?:r\$\s*)?(\d{1,3}(?:\.\d{3})+|\d+)/,
    );

    const hasValueCondition = [
      "ultrapassar",
      "maior",
      "acima",
      "inferior",
      "menor",
      "abaixo",
      "igual",
      "valor",
    ].some((term) => normalizedPrompt.includes(term));

    if (
      hasValueCondition &&
      normalizedPrompt.includes("valor") &&
      !valueMatch
    ) {
      handleGenerationError(
        "Não identificamos o valor necessário para configurar essa condição. Informe um valor específico, como R$ 5.000.",
      );
      return;
    }

    let condition: WorkflowStep | null = null;

    if (hasValueCondition && valueMatch) {
      const rawValue = valueMatch[1].replace(/\./g, "");
      const numericValue = Number(rawValue);

      if (!Number.isFinite(numericValue)) {
        handleGenerationError(
          "Não foi possível interpretar o valor informado.",
        );
        return;
      }

      const operator: ConditionOperator =
        normalizedPrompt.includes("inferior") ||
          normalizedPrompt.includes("menor") ||
          normalizedPrompt.includes("abaixo")
          ? "less_than"
          : normalizedPrompt.includes("igual")
            ? "equals"
            : "greater_than";

      const operatorDescription = {
        greater_than: "ultrapassa",
        less_than: "é inferior a",
        equals: "é igual a",
      };

      condition = {
        id: crypto.randomUUID(),
        type: "condition",
        title: "Valor do pedido",
        description: `Verifica se o valor do pedido ${operatorDescription[operator]} R$ ${numericValue.toLocaleString("pt-BR")}.`,
        field: "pedido.valor",
        operator,
        value: rawValue,
        source: "ai",
      };
    }

    // #endregion CONDITION DETECTION

    // #region BUILD WORKFLOW

    const steps: WorkflowStep[] = [trigger];

    if (condition) {
      steps.push(condition);
    }

    if (hasApproval) {
      steps.push({
        id: crypto.randomUUID(),
        type: "action",
        title: "Solicitar aprovação",
        description: "Encaminha o pedido para aprovação do gerente.",
        action: "request_approval",
        source: "ai",
      });
    }

    if (hasNotification) {
      steps.push({
        id: crypto.randomUUID(),
        type: "action",
        title: "Enviar notificação interna",
        description: "Notifica o responsável comercial.",
        action: "internal_notification",
        source: "ai",
      });
    }

    // #endregion BUILD WORKFLOW

    // #endregion GENERATION

    // #region CREATE AUTOMATION

    const automation = createAutomation(prompt, steps);

    automation.name = hasApproval
      ? "Aprovação de pedidos"
      : "Automação de pedidos";

    automation.description =
      "Fluxo proposto a partir da descrição em linguagem natural.";

    setStatus("success");

    navigate(`/automations/${automation.id}`);

    // #endregion CREATE AUTOMATION
  }

  // #endregion GENERATION

  // #region HELPERS

  function normalizePrompt(value: string) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function handleGenerationError(message: string) {
    setStatus("error");
    setError(message);
  }

  function handlePromptChange(value: string) {
    setPrompt(value);
    setStatus("idle");
    setError("");
  }

  // #endregion HELPERS

  // #region RENDER

  return (
    <>
      <Header
        breadcrumb={[
          { label: "Automações", href: "/automations" },
          { label: "Criar automação" },
        ]}
      />

      <main className="mx-auto h-screen max-w-6xl px-5 py-8 sm:px-6 lg:px-10 lg:py-12">
        <div className="space-y-8 lg:space-y-9">
          <div className="flex items-start gap-3.5">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="m7 uppercase tracking-[0.14em] text-blue-300">
                  AI Workflow Builder
                </span>

                <span className="size-1 rounded-full bg-gray-500" />

                <span className="r7 text-gray-100">
                  Novo fluxo
                </span>
              </div>

              <h1 className="h3 text-text">
                Criar automação
              </h1>
            </div>
          </div>

          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_280px] xl:gap-9">
            {/* MAIN CONTENT */}
            <section className="min-w-0 space-y-5">
              <AIPrompt
                prompt={prompt}
                onPromptChange={handlePromptChange}
                onGenerate={generateAutomation}
                isLoading={status === "loading"}
              />

              <div className="flex items-center gap-2.5 rounded-lg border border-brand-400/15 bg-brand-400/4 p-3.5">
                <span className="size-1.5 shrink-0 rounded-full bg-brand-400" />

                <p className="r7 leading-relaxed text-text">
                  A IA propõe o fluxo. Você mantém o controle sobre a revisão e a publicação.
                </p>
              </div>

              <GenerationFeedback
                status={status}
                error={error}
              />

              <PromptExamples
                onSelect={handlePromptChange}
                disabled={status === "loading"}
              />
            </section>

            {/* SIDEBAR */}
            <aside className="space-y-4">
              <AIGuide />

              <section className="rounded-xl bg-gray-700 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="sb7 text-text">
                    Como funciona?
                  </h3>

                  <span className="r7 text-gray-100">
                    3 etapas
                  </span>
                </div>

                <ol className="mt-5 space-y-5">
                  {[
                    {
                      number: "01",
                      title: "Descreva",
                      description:
                        "Explique o processo que deseja automatizar.",
                    },
                    {
                      number: "02",
                      title: "Revise",
                      description:
                        "Confira as etapas sugeridas pela IA.",
                    },
                    {
                      number: "03",
                      title: "Confirme",
                      description:
                        "Valide e autorize a publicação.",
                    },
                  ].map((step, index) => (
                    <li key={step.number} className="flex gap-3">
                      <span
                        className={`flex size-7 shrink-0 items-center justify-center rounded-lg border ${index === 0
                          ? "border-blue-400/20 bg-blue-400/10 text-blue-300"
                          : "border-gray-700/60 bg-gray-800/50 text-gray-100"
                          }`}
                      >
                        <span className="m7">
                          {step.number}
                        </span>
                      </span>

                      <div className="min-w-0 space-y-1">
                        <h4 className="m7 text-text">
                          {step.title}
                        </h4>

                        <p className="r7 leading-relaxed text-gray-100">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </>
  );

  // #endregion RENDER
}
