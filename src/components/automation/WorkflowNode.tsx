// File: src/components/automation/WorkflowNode.tsx

import {
  CheckCircle2,
  GitBranch,
  Workflow,
  Zap,
} from "lucide-react";

import { Chip } from "@/components/ui/Chip";
import type { WorkflowStep } from "@/data/automations";

interface WorkflowNodeProps {
  step: WorkflowStep;
  index: number;
  selected: boolean;
  onSelect: () => void;
}

export const stepTypeConfig = {
  trigger: {
    label: "Gatilho",
    icon: Zap,
    color: "text-brand-700",
    background: "bg-brand-100",
  },
  condition: {
    label: "Condição",
    icon: GitBranch,
    color: "text-amber-600",
    background: "bg-amber-50",
  },
  action: {
    label: "Ação",
    icon: Workflow,
    color: "text-emerald-700",
    background: "bg-emerald-50",
  },
};

export default function WorkflowNode({
  step,
  index,
  selected,
  onSelect,
}: WorkflowNodeProps) {
  const config = stepTypeConfig[step.type];
  const Icon = config.icon;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={[
        "flex w-full items-center gap-4 border p-4 text-left transition-colors",
        selected
          ? "border-brand-500 bg-brand-100/40"
          : "border-gray-200 hover:border-gray-300 hover:bg-gray-100/50",
      ].join(" ")}
    >
      <div
        className={`flex size-11 shrink-0 items-center justify-center ${config.background} ${config.color}`}
      >
        <Icon size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <span className="r7 font-medium uppercase tracking-wider text-gray-400">
            Etapa {index + 1} · {config.label}
          </span>

          <Chip
            size="sm"
            className={`h-6 px-2 r7 ${
              step.source === "ai"
                ? "bg-purple-50 text-purple-700"
                : "bg-brand-100 text-brand-800"
            }`}
          >
            {step.source === "ai" ? "Sugerido pela IA" : "Editado por você"}
          </Chip>
        </div>

        <h3 className="sb6 truncate text-base-text">
          {step.title}
        </h3>

        <p className="r7 mt-1 line-clamp-2 text-gray-500">
          {step.description}
        </p>
      </div>

      {selected && (
        <CheckCircle2
          size={18}
          className="shrink-0 text-brand-700"
        />
      )}
    </button>
  );
}
