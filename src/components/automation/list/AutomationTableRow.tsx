// File: src/components/automation/list/AutomationTableRow.tsx

import {
  CirclePause,
  CirclePlay,
  Clock3,
  Copy,
  Eye,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";

import type { Automation } from "@/data/automations";
import { formatDate } from "@/data/automations";

interface AutomationTableRowProps {
  automation: Automation;
  onOpen: (automation: Automation) => void;
  onEdit: (automation: Automation) => void;
  onDelete: (automation: Automation) => void;
  onToggleStatus: (automation: Automation) => void;
  onDuplicate: (automation: Automation) => void;
}

const statusConfig = {
  active: {
    label: "Ativa",
    className: "bg-emerald-400/10 text-emerald-400",
    indicator: "bg-emerald-400",
  },
  paused: {
    label: "Pausada",
    className: "bg-amber-400/10 text-amber-400",
    indicator: "bg-amber-400",
  },
  draft: {
    label: "Rascunho",
    className: "bg-gray-600 text-gray-200",
    indicator: "bg-gray-300",
  },
};

function getActivityTime(automation: Automation) {
  return automation.lastExecution || formatDate(automation.updatedAt);
}

export default function AutomationTableRow({
  automation,
  onOpen,
  onEdit,
  onDelete,
  onToggleStatus,
  onDuplicate,
}: AutomationTableRowProps) {
  const status = statusConfig[automation.status];

  return (
    <tr className="group border-b border-gray-700 transition-colors hover:bg-gray-800">
      {/* AUTOMATION */}
      <td className="min-w-52 px-4 py-4">
        <span className="sb6 text-text">{automation.name}</span>
      </td>

      {/* DESCRIPTION */}
      <td className="min-w-64 max-w-sm px-4 py-4">
        <p className="r7 line-clamp-2 text-gray-100">
          {automation.description}
        </p>
      </td>

      {/* STATUS */}
      <td className="whitespace-nowrap px-4 py-4">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 r7 ${status.className}`}
        >
          <span className={`size-1.5 rounded-full ${status.indicator}`} />
          {status.label}
        </span>
      </td>

      {/* TIME */}
      <td className="whitespace-nowrap px-4 py-4">
        <div className="flex items-center gap-2 text-gray-200">
          <Clock3 size={14} className="shrink-0 text-gray-300" />
          <span className="r7">{getActivityTime(automation)}</span>
        </div>
      </td>

      {/* ACTIONS */}
      <td className="sticky right-0 z-10 w-28 min-w-28 bg-gray-900 px-4 py-3
        after:absolute after:inset-y-0 after:left-0 after:w-px
        after:bg-gray-700 after:content-['']"
      >
        <div className="flex items-center justify-end gap-1">
          {/* VIEW DETAILS */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpen(automation)}
            aria-label={`Visualizar ${automation.name}`}
            title="Visualizar detalhes"
          >
            <Eye size={18} />
          </Button>

          {/* MORE ACTIONS */}
          <Dropdown
            className="inline-flex"
            contentClassName="right-0 top-full mt-2 w-48 rounded-lg"
            renderTrigger={({ isOpen, toggle, contentId }) => (
              <Button
                type="button"
                variant={isOpen ? "secondary" : "outline"}
                size="sm"
                aria-label={`Ações de ${automation.name}`}
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={toggle}
              >
                <MoreHorizontal size={18} />
              </Button>
            )}
          >
            {({ close }) => (
              <div className="flex flex-col gap-0.5 p-1.5">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    close();
                    onEdit(automation);
                  }}
                  className="w-full justify-start rounded-lg px-3 text-left"
                >
                  <Pencil size={14} />
                  Editar
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={automation.status === "draft"}
                  onClick={() => {
                    close();
                    onToggleStatus(automation);
                  }}
                  className="w-full justify-start rounded-lg px-3 text-left"
                >
                  {automation.status === "active" ? (
                    <CirclePause size={14} />
                  ) : (
                    <CirclePlay size={14} />
                  )}

                  {automation.status === "active" ? "Pausar" : "Ativar"}
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    close();
                    onDuplicate(automation);
                  }}
                  className="w-full justify-start rounded-lg px-3 text-left"
                >
                  <Copy size={14} />
                  Duplicar
                </Button>

                <div className="my-1 border-t border-gray-600" />

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    close();
                    onDelete(automation);
                  }}
                  className="w-full justify-start rounded-lg px-3 text-left text-red-400 hover:bg-red-400/10 hover:text-red-400"
                >
                  <Trash2 size={14} />
                  Excluir
                </Button>
              </div>
            )}
          </Dropdown>
        </div>
      </td>
    </tr>
  );
}
