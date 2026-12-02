// File: src/components/automation/edit/WorkflowCanvas.tsx

import { GitBranch, Plus, Workflow } from "lucide-react";

import WorkflowNode from "./WorkflowNode";

import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

import type { Automation } from "@/data/automations";

interface WorkflowCanvasProps {
  automation: Automation;
  selectedStepId: string | null;
  onSelectStep: (id: string) => void;
  onAddAction: () => void;
  onAddCondition: () => void;
}

export default function WorkflowCanvas({
  automation,
  selectedStepId,
  onSelectStep,
  onAddAction,
  onAddCondition,
}: WorkflowCanvasProps) {
  return (
    <section className="space-y-5 rounded-lg border border-gray-700 bg-base-background p-4 lg:p-5">
      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Workflow size={18} className="shrink-0 text-gray-100" />

            <h2 className="sb5 text-text">
              Fluxo de automação
            </h2>
          </div>

          <p className="r7 mt-1 text-gray-100">
            Selecione uma etapa para editar suas configurações.
          </p>
        </div>

        <Chip
          size="sm"
          className="border border-gray-700 bg-gray-800 px-3 r7 text-gray-100"
        >
          {automation.steps.length} etapas
        </Chip>
      </header>

      {/* WORKFLOW */}
      {automation.steps.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-600 px-4 py-10 text-center">
          <div className="mb-3 flex size-11 items-center justify-center rounded-lg border border-gray-700 bg-gray-800">
            <Workflow size={20} className="text-gray-100" />
          </div>

          <h3 className="sb6 text-text">
            Nenhuma etapa disponível
          </h3>

          <p className="r7 mt-1 text-gray-100">
            Adicione uma condição ou ação para começar.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {automation.steps.map((step, index) => (
            <div key={step.id}>
              <WorkflowNode
                step={step}
                index={index}
                selected={selectedStepId === step.id}
                onSelect={() => onSelectStep(step.id)}
              />

              {index < automation.steps.length - 1 && (
                <div className="ml-8.75 h-4 w-px bg-gray-700" />
              )}
            </div>
          ))}
        </div>
      )}

      {/* ACTIONS */}
      <footer className="flex flex-wrap gap-2 border-t border-gray-700 pt-4">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={onAddCondition}
        >
          <GitBranch size={15} />
          Adicionar condição
        </Button>

        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={onAddAction}
        >
          <Plus size={15} />
          Adicionar ação
        </Button>
      </footer>
    </section>
  );
}
