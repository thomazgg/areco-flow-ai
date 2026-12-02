/* File: src/pages/DashboardPage.tsx */

import {
  CirclePause,
  CirclePlay,
  Clock3,
  Grid2X2,
  List,
  Plus,
  Trash2,
  Workflow
} from "lucide-react";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/Button";

import AutomationCard from "@/components/layout/AutomationCard";
import Header from "@/components/layout/Header";
import Modal from "@/components/ui/Modal";
import {
  deleteAutomation,
  getAutomations,
  type Automation,
  type AutomationStatus
} from "@/data/automations";

type FilterType = "all" | AutomationStatus;
type ViewType = "grid" | "list";

const statusConfig: Record<
  AutomationStatus,
  {
    label: string;
    icon: typeof CirclePlay;
    className: string;
  }
> = {
  active: {
    label: "Ativa",
    icon: CirclePlay,
    className: "bg-emerald-500/10 text-emerald-400",
  },
  paused: {
    label: "Pausada",
    icon: CirclePause,
    className: "bg-amber-500/10 text-amber-400",
  },
  draft: {
    label: "Rascunho",
    icon: Clock3,
    className: "bg-gray-600/50 text-gray-200",
  },
};

export default function DashboardPage() {
  const navigate = useNavigate();

  const [automations, setAutomations] = useState<Automation[]>([]);
  const [selectedAutomation, setSelectedAutomation] =
    useState<Automation | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [view, setView] = useState<ViewType>("grid");

  useEffect(() => {
    setAutomations(getAutomations());
  }, []);

  const activeCount = automations.filter(
    (item) => item.status === "active",
  ).length;

  const pausedCount = automations.filter(
    (item) => item.status === "paused",
  ).length;

  const draftCount = automations.filter(
    (item) => item.status === "draft",
  ).length;

  const filteredAutomations =
    activeFilter === "all"
      ? automations
      : automations.filter((item) => item.status === activeFilter);

  const filters: {
    label: string;
    value: FilterType;
    count: number;
  }[] = [
      { label: "Todas", value: "all", count: automations.length },
      { label: "Ativas", value: "active", count: activeCount },
      { label: "Pausadas", value: "paused", count: pausedCount },
      { label: "Rascunhos", value: "draft", count: draftCount },
    ];

  const metrics = [
    {
      label: "Ativas",
      value: activeCount,
      icon: CirclePlay,
      iconClass: "text-emerald-400",
    },
    {
      label: "Pausadas",
      value: pausedCount,
      icon: CirclePause,
      iconClass: "text-amber-400",
    },
    {
      label: "Rascunhos",
      value: draftCount,
      icon: Clock3,
      iconClass: "text-gray-200",
    },
  ];

  const openDeleteModal = (
    event: MouseEvent<HTMLButtonElement>,
    automation: Automation,
  ) => {
    event.preventDefault();
    event.stopPropagation();

    setSelectedAutomation(automation);
    setShowDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedAutomation(null);
  };

  const handleDelete = () => {
    if (!selectedAutomation) return;

    setAutomations(deleteAutomation(selectedAutomation.id));
    closeDeleteModal();
  };

  const renderAutomation = (automation: Automation) => (
    <AutomationCard
      key={automation.id}
      automation={automation}
      view={view}
      onDelete={(automation) => {
        setSelectedAutomation(automation);
        setShowDeleteModal(true);
      }}
    />
  );

  return (
    <div className="w-full">
      {/* HEADER */}
      <Header
        title="Dashboard"
        actions={[
          {
            label: "Criar automação",
            icon: Plus,
            variant: "primary",
            onClick: () => navigate("/automations/new"),
          },
        ]}
      />

      {/* METRICS */}
      <section className="grid grid-cols-1 gap-2 sm:grid-cols-3 p-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <article
              key={metric.label}
              className="flex items-center gap-3 rounded-lg border border-gray-700 p-3"
            >
              <div className={`flex size-10 items-center justify-center rounded-lg bg-gray-700 ${metric.iconClass}`}>
                <Icon size={20} />
              </div>

              <div className="flex items-baseline gap-2">
                <span className="sb3 tabular-nums text-text">
                  {metric.value}
                </span>

                <span className="r6 text-gray-100">
                  {metric.label}
                </span>
              </div>
            </article>
          );
        })}
      </section>

      {/* AUTOMATIONS */}
      <section className="space-y-4 p-4">
        <div>
          <h2 className="sb1 text-text">
            Suas automações
          </h2>

          <p className="r6 mt-1 text-gray-100">
            Gerencie e acompanhe seus fluxos de trabalho.
          </p>
        </div>

        {/* FILTERS AND VIEW */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;

              return (
                <Button
                  key={filter.value}
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`
                    ${isActive
                      ? "bg-brand-800 text-white hover:bg-brand-700"
                      : "bg-transparent text-text hover:bg-gray-600"
                    }
                  `}
                >
                  <span className="r7">
                    {filter.label}
                  </span>

                  <span
                    className={`r7 tabular-nums ${isActive ? "text-white/70" : "text-gray-200"
                      }`}
                  >
                    {filter.count}
                  </span>
                </Button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-1 sm:justify-end">
            <span className="r7 text-gray-200">
              {filteredAutomations.length} resultados
            </span>

            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label="Visualização em lista"
              aria-pressed={view === "list"}
              title="Visualização em lista"
              className={`
                ${view === "list"
                  ? "bg-gray-500 text-text"
                  : "text-gray-200"
                }`}
              onClick={() => setView("list")}
            >
              <List size={16} />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              aria-label="Visualização em grade"
              aria-pressed={view === "grid"}
              title="Visualização em grade"
              className={`
                ${view === "grid"
                  ? "bg-gray-500 text-text"
                  : "text-gray-200"
                }`}
              onClick={() => setView("grid")}
            >
              <Grid2X2 size={15} />
            </Button>
          </div>
        </div>

        {/* AUTOMATION RESULTS */}
        {automations.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl bg-gray-700 px-5 py-12 text-center">
            <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-gray-600 text-text">
              <Workflow size={20} />
            </div>

            <h3 className="sb2 text-text">
              Nenhuma automação criada
            </h3>

            <p className="r6 mt-2 max-w-lg text-gray-100">
              Comece descrevendo uma tarefa que gostaria de automatizar.
            </p>

            <Button
              type="button"
              variant="primary"
              size="sm"
              className="mt-5"
              onClick={() => navigate("/automations/new")}
            >
              <Plus size={14} />
              Criar primeira automação
            </Button>
          </div>
        ) : filteredAutomations.length === 0 ? (
          <div className="rounded-xl bg-gray-700 px-5 py-10 text-center">
            <p className="sb6 text-text">
              Nenhuma automação nesta categoria
            </p>

            <p className="r7 mt-1 text-gray-100">
              Selecione outro filtro para visualizar suas automações.
            </p>
          </div>
        ) : (
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3"
                : "flex flex-col gap-2"
            }
          >
            {filteredAutomations.map(renderAutomation)}
          </div>
        )}
      </section>

      {/* DELETE MODAL */}
      <Modal
        open={showDeleteModal && !!selectedAutomation}
        onClose={closeDeleteModal}
        title="Excluir automação?"
        icon={Trash2}
        alertDialog
        description={
          <>
            Tem certeza de que deseja excluir{" "}
            <strong className="text-text">
              {selectedAutomation?.name}
            </strong>
            ? Essa ação não poderá ser desfeita.
          </>
        }
        footer={
          <div className="
              flex flex-col-reverse gap-2
              sm:flex-row sm:justify-end
            ">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-full cursor-pointer sm:w-auto"
              onClick={closeDeleteModal}
            >
              Cancelar
            </Button>

            <Button
              type="button"
              variant="primary"
              size="sm"
              className="
                w-full cursor-pointer
                bg-red-600 text-white
                hover:bg-red-700
                focus-visible:ring-red-500
                sm:w-auto
              "
              onClick={handleDelete}
            >
              <Trash2 size={14} />
              Excluir automação
            </Button>
          </div>
        }
      />
    </div>
  );
}
