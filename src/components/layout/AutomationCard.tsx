
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  CirclePause,
  CirclePlay,
  Clock3,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import {
  formatDate,
  type Automation,
  type AutomationStatus,
} from "@/data/automations";

type AutomationCardProps = {
  automation: Automation;
  view?: "grid" | "list";
  onDelete: (automation: Automation) => void;
};

const statusConfig: Record<
  AutomationStatus,
  {
    label: string;
    icon: typeof CirclePlay;
    color: string;
    background: string;
  }
> = {
  active: {
    label: "Ativa",
    icon: CirclePlay,
    color: "text-emerald-400",
    background: "bg-emerald-400/10",
  },
  paused: {
    label: "Pausada",
    icon: CirclePause,
    color: "text-amber-400",
    background: "bg-amber-400/10",
  },
  draft: {
    label: "Rascunho",
    icon: Clock3,
    color: "text-gray-200",
    background: "bg-gray-600/60",
  },
};

export default function AutomationCard({
  automation,
  view = "grid",
  onDelete,
}: AutomationCardProps) {
  const status = statusConfig[automation.status];
  const StatusIcon = status.icon;

  return (
    <article
      className={`
        group relative flex min-w-0 overflow-hidden
        rounded-xl border border-gray-600/60
        bg-gray-700/70 transition-all duration-200
        hover:border-gray-500 hover:bg-gray-700
        ${
          view === "grid"
            ? "flex-col"
            : "flex-row items-center"
        }
      `}
    >
      <Link
        to={`/automations/${automation.id}`}
        aria-label={`Abrir automação ${automation.name}`}
        className={`
          flex min-w-0 flex-1 cursor-pointer
          transition-colors
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-inset
          focus-visible:ring-brand-500
          ${
            view === "grid"
              ? "flex-col p-3"
              : "items-center gap-4 p-3"
          }
        `}
      >
        <div
          className={`
            flex min-w-0 flex-1 gap-3
            ${view === "grid" ? "items-start" : "items-center"}
          `}
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gray-600/70 text-gray-100">
            <Activity size={18} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="sb5 min-w-0 truncate text-text">
                {automation.name}
              </h3>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 r7 ${status.background} ${status.color}`}
              >
                <StatusIcon size={11} />
                {status.label}
              </span>
            </div>

            {view === "grid" && (
              <>
                <p className="r7 mt-2 line-clamp-2 leading-relaxed text-gray-100">
                  {automation.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="r7 inline-flex items-center gap-1.5 text-gray-200">
                    <CalendarDays size={13} />
                    {formatDate(automation.updatedAt)}
                  </span>

                  <span className="r7 inline-flex min-w-0 items-center gap-1.5 text-gray-200">
                    <Activity size={13} />
                    <span className="truncate">
                      {automation.lastExecution ?? "Sem execuções"}
                    </span>
                  </span>
                </div>
              </>
            )}

            {view === "list" && (
              <span className="r7 mt-1 inline-flex items-center gap-1.5 text-gray-200">
                <CalendarDays size={12} />
                {formatDate(automation.updatedAt)}
              </span>
            )}
          </div>
        </div>

        {view === "grid" && (
          <div className="mt-4 flex w-full items-center justify-between border-t border-gray-600/60 pt-3">
            <span className="inline-flex items-center gap-1 r7 text-gray-200 transition-colors">
              Ver detalhes
              <ArrowUpRight size={13} />
            </span>
          </div>
        )}
      </Link>

      <div
        className="absolute top-3 right-3 z-10 flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100"
      >
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={`Excluir ${automation.name}`}
          title="Excluir automação"
          onClick={() => onDelete(automation)}
          className="cursor-pointer text-gray-200 transition-colors hover:text-red-400"
        >
          <Trash2 size={14} />
        </Button>
      </div>
    </article>
  );
}
