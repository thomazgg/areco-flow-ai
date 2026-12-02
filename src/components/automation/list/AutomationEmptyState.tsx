// File: src/components/automation/list/AutomationEmptyState.tsx

import { Plus, Workflow } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface AutomationEmptyStateProps {
  hasFilters?: boolean;
  onCreate: () => void;
  onClearFilters?: () => void;
}

export default function AutomationEmptyState({
  hasFilters = false,
  onCreate,
  onClearFilters,
}: AutomationEmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-lg bg-gray-700 px-5 py-12 text-center">
      <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-gray-600 text-text">
        <Workflow size={21} />
      </div>

      <h3 className="sb2 text-text">
        {hasFilters
          ? "Nenhuma automação encontrada"
          : "Nenhuma automação criada"}
      </h3>

      <p className="r6 mt-2 max-w-md text-gray-100">
        {hasFilters
          ? "Não encontramos automações com os critérios selecionados. Tente ajustar sua busca ou os filtros."
          : "Comece descrevendo uma tarefa que gostaria de automatizar."}
      </p>

      {hasFilters ? (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-5"
          onClick={onClearFilters}
        >
          Limpar filtros
        </Button>
      ) : (
        <Button
          type="button"
          variant="primary"
          size="sm"
          className="mt-5"
          onClick={onCreate}
        >
          <Plus size={14} />
          Criar primeira automação
        </Button>
      )}
    </div>
  );
}
