// File: src/pages/AutomationsPage.tsx

import {
  CirclePause,
  CirclePlay,
  Clock3,
  Plus,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

import AutomationEmptyState from "@/components/automation/list/AutomationEmptyState";
import AutomationFilters from "@/components/automation/list/AutomationFilters";
import AutomationTable from "@/components/automation/list/AutomationTable";

import {
  deleteAutomation,
  getAutomations,
  saveAutomation,
  saveAutomations,
  type Automation,
  type AutomationStatus,
} from "@/data/automations";

type FilterType = "all" | AutomationStatus;

export default function AutomationsPage() {
  const navigate = useNavigate();

  const [automations, setAutomations] = useState<Automation[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");

  const [selectedAutomation, setSelectedAutomation] =
    useState<Automation | null>(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    setAutomations(getAutomations());
  }, []);

  const counts = useMemo(
    () => ({
      all: automations.length,
      active: automations.filter((item) => item.status === "active").length,
      paused: automations.filter((item) => item.status === "paused").length,
      draft: automations.filter((item) => item.status === "draft").length,
    }),
    [automations],
  );

  const filteredAutomations = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("pt-BR");

    return automations.filter((automation) => {
      const matchesStatus =
        activeFilter === "all" || automation.status === activeFilter;

      const matchesSearch =
        !normalizedSearch ||
        automation.name.toLocaleLowerCase("pt-BR").includes(normalizedSearch) ||
        automation.description
          .toLocaleLowerCase("pt-BR")
          .includes(normalizedSearch);

      return matchesStatus && matchesSearch;
    });
  }, [automations, activeFilter, search]);

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedAutomation(null);
  };

  const handleDelete = () => {
    if (!selectedAutomation) return;

    setAutomations(deleteAutomation(selectedAutomation.id));
    closeDeleteModal();
  };

  const handleToggleStatus = (automation: Automation) => {
    if (automation.status === "draft") return;

    const updatedAutomation: Automation = {
      ...automation,
      status: automation.status === "active" ? "paused" : "active",
      updatedAt: new Date().toISOString(),
    };

    saveAutomation(updatedAutomation);

    setAutomations((current) =>
      current.map((item) =>
        item.id === updatedAutomation.id ? updatedAutomation : item,
      ),
    );
  };

  const handleDuplicate = (automation: Automation) => {
    const now = new Date().toISOString();

    const duplicatedAutomation: Automation = {
      ...automation,
      id: crypto.randomUUID(),
      name: `${automation.name} (cópia)`,
      status: "draft",
      updatedAt: now,
      lastExecution: undefined,
      steps: automation.steps.map((step) => ({
        ...step,
        id: crypto.randomUUID(),
      })),
      auditEvents: [
        {
          id: crypto.randomUUID(),
          action: "created",
          actor: "João Developer",
          timestamp: now,
          summary: "Automação duplicada a partir de um fluxo existente.",
        },
      ],
    };

    const updatedAutomations = [duplicatedAutomation, ...automations];

    saveAutomations(updatedAutomations);
    setAutomations(updatedAutomations);
  };

  const handleEdit = (automation: Automation) => {
    navigate(`/automations/${automation.id}`);
  };

  const handleOpen = (automation: Automation) => {
    navigate(`/automations/${automation.id}`);
  };

  const clearFilters = () => {
    setActiveFilter("all");
    setSearch("");
  };

  return (
    <div className="w-full">
      <Header
        title="Automações"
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
      <section className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-3">
        {[
          {
            label: "Ativas",
            value: counts.active,
            icon: CirclePlay,
            iconClass: "text-emerald-400",
          },
          {
            label: "Pausadas",
            value: counts.paused,
            icon: CirclePause,
            iconClass: "text-amber-400",
          },
          {
            label: "Rascunhos",
            value: counts.draft,
            icon: Clock3,
            iconClass: "text-gray-200",
          },
        ].map((metric) => {
          const Icon = metric.icon;

          return (
            <article
              key={metric.label}
              className="flex items-center gap-3 rounded-lg border border-gray-700 p-3"
            >
              <div
                className={`flex size-10 items-center justify-center rounded-lg bg-gray-700 ${metric.iconClass}`}
              >
                <Icon size={20} />
              </div>

              <div className="flex items-baseline gap-2">
                <span className="sb3 tabular-nums text-text">
                  {metric.value}
                </span>

                <span className="r6 text-gray-100">{metric.label}</span>
              </div>
            </article>
          );
        })}
      </section>

      {/* AUTOMATION LIST */}
      <section className="space-y-4 p-4">
        <div>
          <h2 className="sb1 text-text">Todas as automações</h2>

          <p className="r6 mt-1 text-gray-100">
            Consulte, organize e acompanhe seus fluxos de trabalho.
          </p>
        </div>

        <AutomationFilters
          activeFilter={activeFilter}
          search={search}
          counts={counts}
          onFilterChange={setActiveFilter}
          onSearchChange={setSearch}
        />

        {filteredAutomations.length > 0 ? (
          <AutomationTable
            automations={filteredAutomations}
            onOpen={handleOpen}
            onEdit={handleEdit}
            onDelete={(automation) => {
              setSelectedAutomation(automation);
              setShowDeleteModal(true);
            }}
            onToggleStatus={handleToggleStatus}
            onDuplicate={handleDuplicate}
          />
        ) : (
          <AutomationEmptyState
            hasFilters={automations.length > 0}
            onCreate={() => navigate("/automations/new")}
            onClearFilters={clearFilters}
          />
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
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-full sm:w-auto"
              onClick={closeDeleteModal}
            >
              Cancelar
            </Button>

            <Button
              type="button"
              variant="primary"
              size="sm"
              className="
                w-full bg-red-600 text-white hover:bg-red-700
                focus-visible:ring-red-500 sm:w-auto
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
