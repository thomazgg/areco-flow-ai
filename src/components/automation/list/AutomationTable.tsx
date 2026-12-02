// File: src/components/automation/list/AutomationTable.tsx

import type { Automation } from "@/data/automations";

import AutomationTableRow from "./AutomationTableRow";

interface AutomationTableProps {
  automations: Automation[];
  onOpen: (automation: Automation) => void;
  onEdit: (automation: Automation) => void;
  onDelete: (automation: Automation) => void;
  onToggleStatus: (automation: Automation) => void;
  onDuplicate: (automation: Automation) => void;
}

export default function AutomationTable({
  automations,
  onOpen,
  onEdit,
  onDelete,
  onToggleStatus,
  onDuplicate,
}: AutomationTableProps) {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-gray-700">
      <div className="overflow-x-auto">
        <table className="w-full min-w-212.5 border-collapse text-left">
          <thead className="bg-gray-800">
            <tr className="border-b border-gray-700">
              <th className="px-4 py-3 r7 font-medium text-gray-200">
                Automação
              </th>

              <th className="px-4 py-3 r7 font-medium text-gray-200">
                Descrição
              </th>

              <th className="px-4 py-3 r7 font-medium text-gray-200">
                Status
              </th>

              <th className="px-4 py-3 r7 font-medium text-gray-200">
                Hora
              </th>

              <th className="w-16 px-4 py-3 text-right r7 font-medium text-gray-200">
                Ações
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-700 bg-gray-800/40">
            {automations.map((automation) => (
              <AutomationTableRow
                key={automation.id}
                automation={automation}
                onOpen={onOpen}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggleStatus={onToggleStatus}
                onDuplicate={onDuplicate}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
