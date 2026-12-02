/* File: src/data/automations.ts */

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
  updatedAt: string;
  lastExecution?: string;
  steps: WorkflowStep[];
  auditEvents: AuditEvent[];
}

const STORAGE_KEY = "areco-flow-automations";

const initialAutomations: Automation[] = [
  {
    id: "1001",
    name: "Aprovação de pedidos",
    description: "Solicita aprovação para pedidos acima de R$ 5.000.",
    prompt: "Quando um pedido ultrapassar R$ 5.000...",
    status: "active",
    updatedAt: new Date().toISOString(),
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
    updatedAt: new Date().toISOString(),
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
    updatedAt: new Date().toISOString(),
    steps: [],
    auditEvents: [],
  },
];

export function getAutomations(): Automation[] {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialAutomations));
    return initialAutomations;
  }

  try {
    return JSON.parse(stored) as Automation[];
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialAutomations));
    return initialAutomations;
  }
}

export function saveAutomations(automations: Automation[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(automations));
}

export function getAutomation(id: string) {
  return getAutomations().find((automation) => automation.id === id);
}

export function saveAutomation(automation: Automation) {
  const automations = getAutomations();
  const index = automations.findIndex((item) => item.id === automation.id);

  if (index >= 0) {
    automations[index] = automation;
  } else {
    automations.unshift(automation);
  }

  saveAutomations(automations);
}

export function deleteAutomation(id: string) {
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

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}
