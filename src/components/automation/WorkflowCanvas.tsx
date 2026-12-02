// File: src/components/automation/WorkflowCanvas.tsx

import { GitBranch, Plus, Workflow } from "lucide-react";

import WorkflowNode from "./WorkflowNode";

import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

import type { Automation, WorkflowStep } from "@/data/automations";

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
    <section className="space-y-5 border border-gray-200 bg-base-background p-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Workflow size={19} className="text-gray-500" />

            <h2 className="sb5 text-base-text">
              Fluxo de automação
            </h2>
          </div>

          <p className="r7 mt-1 text-gray-500">
            Selecione uma etapa para editar suas configurações.
          </p>
        </div>

        <Chip size="sm" className="r7 text-gray-500">
          {automation.steps.length} etapas
        </Chip>
      </header>

      {automation.steps.length === 0 ? (
        <div className="border border-dashed border-gray-300 p-8 text-center">
          <Workflow
            size={24}
            className="mx-auto mb-3 text-gray-400"
          />

          <p className="sb6 text-base-text">
            Nenhuma etapa disponível
          </p>

          <p className="r7 mt-1 text-gray-500">
            Adicione uma etapa para começar.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {automation.steps.map((step: WorkflowStep, index) => (
            <div key={step.id}>
              <WorkflowNode
                step={step}
                index={index}
                selected={selectedStepId === step.id}
                onSelect={() => onSelectStep(step.id)}
              />

              {index < automation.steps.length - 1 && (
                <div className="ml-8.75 h-4 w-px bg-gray-200" />
              )}
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2 border-t border-gray-200 pt-5">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onAddCondition}
        >
          <GitBranch size={16} />
          Adicionar condição
        </Button>

        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onAddAction}
        >
          <Plus size={16} />
          Adicionar ação
        </Button>
      </div>
    </section>
  );
}
