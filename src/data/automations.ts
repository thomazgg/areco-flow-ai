/* File: src/data/automations.ts */

// #region TYPES

export type AutomationStatus = "draft" | "active" | "paused";
export type WorkflowStepType = "trigger" | "condition" | "action";
export type UserRole = "analyst" | "manager";

export interface WorkflowStep {
  id: string;
  type: WorkflowStepType;
  title: string;
  description: string;
  field?: string;
  operator?: string;
  value?: string;
  action?: string;
  source: "ai" | "user";
}

export interface AuditEvent {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  summary: string;
}

export interface Automation {
  id: string;
  name: string;
  description: string;
  prompt: string;
  status: AutomationStatus;
  createdAt: string;
  updatedAt: string;
  lastExecution?: string;
  steps: WorkflowStep[];
  auditEvents: AuditEvent[];
}

// #endregion

// #region CONSTANTS

const STORAGE_KEY = "areco-flow-automations";

const now = new Date().toISOString();

const initialAutomations: Automation[] = [
  {
    id: "1001",
    name: "Aprovação de pedidos",
    description: "Solicita aprovação para pedidos acima de R$ 5.000.",
    prompt: "Quando um pedido ultrapassar R$ 5.000...",
    status: "active",
    createdAt: now,
    updatedAt: now,
    lastExecution: "Hoje, 14:32",
    steps: [],
    auditEvents: [],
  },
  {
    id: "1002",
    name: "Notificação de pedidos",
    description: "Notifica o responsável quando um pedido é atualizado.",
    prompt: "Quando um pedido for atualizado...",
    status: "paused",
    createdAt: now,
    updatedAt: now,
    lastExecution: "Ontem, 16:20",
    steps: [],
    auditEvents: [],
  },
  {
    id: "1003",
    name: "Revisão de pedidos",
    description: "Fluxo de revisão de pedidos em rascunho.",
    prompt: "Revisar pedidos pendentes.",
    status: "draft",
    createdAt: now,
    updatedAt: now,
    steps: [],
    auditEvents: [],
  },
];

// #endregion

// #region HELPERS

function isValidStatus(status: unknown): status is AutomationStatus {
  return (
    status === "draft" ||
    status === "active" ||
    status === "paused"
  );
}

function isValidAutomation(
  automation: unknown,
): automation is Partial<Automation> & Pick<Automation, "id" | "name"> {
  if (!automation || typeof automation !== "object") {
    return false;
  }

  const item = automation as Record<string, unknown>;

  return (
    typeof item.id === "string" &&
    typeof item.name === "string"
  );
}

function normalizeAutomation(
  automation: Partial<Automation> & Pick<Automation, "id" | "name">,
): Automation {
  const fallbackDate =
    typeof automation.updatedAt === "string"
      ? automation.updatedAt
      : new Date().toISOString();

  return {
    id: automation.id,
    name: automation.name,
    description: automation.description ?? "",
    prompt: automation.prompt ?? "",
    status: isValidStatus(automation.status)
      ? automation.status
      : "draft",
    createdAt: automation.createdAt ?? fallbackDate,
    updatedAt: fallbackDate,
    lastExecution: automation.lastExecution,
    steps: Array.isArray(automation.steps)
      ? automation.steps
      : [],
    auditEvents: Array.isArray(automation.auditEvents)
      ? automation.auditEvents
      : [],
  };
}

// #endregion

// #region STORAGE

export function getAutomations(): Automation[] {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    saveAutomations(initialAutomations);
    return initialAutomations;
  }

  try {
    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      throw new Error("Invalid automation storage format.");
    }

    const automations = parsed
      .filter(isValidAutomation)
      .map(normalizeAutomation);

    // Persist migrated and normalized data.
    saveAutomations(automations);

    return automations;
  } catch {
    saveAutomations(initialAutomations);
    return initialAutomations;
  }
}

export function saveAutomations(automations: Automation[]): void {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(automations),
  );
}

// #endregion

// #region CRUD

export function getAutomation(id: string): Automation | undefined {
  return getAutomations().find(
    (automation) => automation.id === id,
  );
}

export function saveAutomation(automation: Automation): void {
  const automations = getAutomations();

  const existingIndex = automations.findIndex(
    (item) => item.id === automation.id,
  );

  const existing = existingIndex >= 0
    ? automations[existingIndex]
    : undefined;

  const now = new Date().toISOString();

  const updatedAutomation: Automation = {
    ...automation,
    createdAt: automation.createdAt ?? existing?.createdAt ?? now,
    updatedAt: now,
  };

  if (existingIndex >= 0) {
    automations[existingIndex] = updatedAutomation;
  } else {
    automations.unshift(updatedAutomation);
  }

  saveAutomations(automations);
}

export function deleteAutomation(id: string): Automation[] {
  const automations = getAutomations();

  const updatedAutomations = automations.filter(
    (automation) => automation.id !== id,
  );

  saveAutomations(updatedAutomations);

  return updatedAutomations;
}

export function createAutomation(
  prompt: string,
  steps: WorkflowStep[],
): Automation {
  const now = new Date().toISOString();

  const automation: Automation = {
    id: crypto.randomUUID(),
    name: "Automação de pedidos",
    description: "Automação gerada a partir de uma descrição.",
    prompt,
    status: "draft",
    createdAt: now,
    updatedAt: now,
    steps,
    auditEvents: [
      {
        id: crypto.randomUUID(),
        action: "created",
        actor: "João Developer",
        timestamp: now,
        summary: "Automação criada com auxílio da simulação de IA.",
      },
    ],
  };

  saveAutomation(automation);

  return automation;
}

// #endregion

// #region FORMATTERS

export function formatDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Data indisponível";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

export function formatDateTime(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Data indisponível";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsedDate);
}

// #endregion
