// File: src/components/automation/edit/WorkflowNode.tsx

import {
  CheckCircle2,
  GitBranch,
  Workflow,
  Zap,
} from "lucide-react";

import { Chip } from "@/components/ui/Chip";
import type { WorkflowStep } from "@/data/automations";

// #region CONSTANTS

export const stepTypeConfig = {
  trigger: {
    label: "Gatilho",
    icon: Zap,
    color: "text-brand-400",
    background: "bg-brand-400/10",
    border: "border-brand-400/20",
  },
  condition: {
    label: "Condição",
    icon: GitBranch,
    color: "text-amber-400",
    background: "bg-amber-400/10",
    border: "border-amber-400/20",
  },
  action: {
    label: "Ação",
    icon: Workflow,
    color: "text-emerald-400",
    background: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
};

// #endregion CONSTANTS

// #region TYPES

interface WorkflowNodeProps {
  step: WorkflowStep;
  index: number;
  selected: boolean;
  onSelect: () => void;
}

// #endregion TYPES

export default function WorkflowNode({
  step,
  index,
  selected,
  onSelect,
}: WorkflowNodeProps) {
  const config = stepTypeConfig[step.type];
  const Icon = config.icon;

  const sourceConfig = {
    ai: {
      label: "Sugerido pela IA",
      className: "border-purple-400/20 bg-purple-400/10 text-purple-400",
    },
    user: {
      label: "Editado por você",
      className: "border-brand-400/20 bg-brand-400/10 text-brand-400",
    },
  };

  const source = sourceConfig[step.source];

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={[
        "group flex w-full items-center gap-4 rounded-lg border p-4 text-left",
        "transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/40",
        selected
          ? "border-brand-400/50 bg-brand-400/5 shadow-[0_0_20px_rgba(255,0,76,0.06)]"
          : "border-gray-700 bg-gray-800/40 hover:border-gray-500 hover:bg-gray-800",
      ].join(" ")}
    >
      {/* STEP ICON */}
      <div
        className={[
          "flex size-11 shrink-0 items-center justify-center rounded-lg border",
          config.background,
          config.color,
          config.border,
        ].join(" ")}
      >
        <Icon size={19} />
      </div>

      {/* STEP INFORMATION */}
      <div className="min-w-0 flex-1">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <span className="r7 font-medium uppercase tracking-wider text-gray-100">
            Etapa {index + 1} · {config.label}
          </span>

          <Chip
            size="sm"
            className={`h-6 border px-2 r7 ${source.className}`}
          >
            {source.label}
          </Chip>
        </div>

        <h3 className="sb6 truncate text-text">
          {step.title}
        </h3>

        <p className="r7 mt-1 line-clamp-2 text-gray-100">
          {step.description}
        </p>
      </div>

      {/* SELECTION INDICATOR */}
      {selected && (
        <CheckCircle2
          size={18}
          aria-label="Etapa selecionada"
          className="shrink-0 text-brand-400"
        />
      )}
    </button>
  );
}
