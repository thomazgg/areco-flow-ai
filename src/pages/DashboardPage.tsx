
/* File: src/pages/DashboardPage.tsx */

import {
  ArrowRight,
  CirclePause,
  CirclePlay,
  Clock3,
  Plus,
  Workflow,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";

import {
  formatDate,
  formatDateTime,
  getAutomations,
  type Automation,
  type AutomationStatus,
} from "@/data/automations";

// #region CONFIGURATION

const statusConfig: Record<
  AutomationStatus,
  {
    label: string;
    color: string;
    bar: string;
    icon: typeof CirclePlay;
  }
> = {
  active: {
    label: "Ativa",
    color: "text-emerald-400",
    bar: "bg-emerald-400",
    icon: CirclePlay,
  },
  paused: {
    label: "Pausada",
    color: "text-amber-400",
    bar: "bg-amber-400",
    icon: CirclePause,
  },
  draft: {
    label: "Rascunho",
    color: "text-gray-200",
    bar: "bg-gray-400",
    icon: Clock3,
  },
};

// #endregion

export default function DashboardPage() {
  const navigate = useNavigate();

  const [automations, setAutomations] = useState<Automation[]>([]);

  // #region DATA

  useEffect(() => {
    setAutomations(getAutomations());
  }, []);

  const stats = useMemo(() => {
    const active = automations.filter(
      (item) => item.status === "active",
    ).length;

    const paused = automations.filter(
      (item) => item.status === "paused",
    ).length;

    const draft = automations.filter(
      (item) => item.status === "draft",
    ).length;

    return {
      total: automations.length,
      active,
      paused,
      draft,
    };
  }, [automations]);

  const recentAutomations = useMemo(
    () =>
      [...automations]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime(),
        )
        .slice(0, 3),
    [automations],
  );

  const lastUpdated = useMemo(
    () =>
      [...automations].sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() -
          new Date(a.updatedAt).getTime(),
      )[0],
    [automations],
  );

  const statusData = [
    { status: "active" as const, count: stats.active },
    { status: "paused" as const, count: stats.paused },
    { status: "draft" as const, count: stats.draft },
  ];

  // #endregion

  // #region RENDER

  return (
    <div className="w-full">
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

      <div className="space-y-3 p-3">
        {/* OVERVIEW */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <article className="rounded-lg border border-gray-700 p-4">
            <div className="flex items-center justify-between">
              <span className="r6 text-gray-100">
                Total de automações
              </span>
              <Workflow size={18} className="text-gray-200" />
            </div>

            <p className="sb3 mt-3 tabular-nums text-text">
              {stats.total}
            </p>

            <p className="r7 mt-1 text-gray-200">
              Fluxos cadastrados
            </p>
          </article>

          <article className="rounded-lg border border-gray-700 p-4">
            <div className="flex items-center justify-between">
              <span className="r6 text-gray-100">
                Automações ativas
              </span>
              <CirclePlay size={18} className="text-emerald-400" />
            </div>

            <p className="sb3 mt-3 tabular-nums text-text">
              {stats.active}
            </p>

            <p className="r7 mt-1 text-gray-200">
              Fluxos habilitados
            </p>
          </article>

          <article className="rounded-lg border border-gray-700 p-4">
            <div className="flex items-center justify-between">
              <span className="r6 text-gray-100">
                Última atualização
              </span>
              <Clock3 size={18} className="text-gray-200" />
            </div>

            <p className="sb5 mt-3 text-text">
              {lastUpdated
                ? formatDateTime(lastUpdated.updatedAt)
                : "—"}
            </p>

            <p className="r7 mt-1 truncate text-gray-200">
              {lastUpdated?.name ?? "Nenhuma atividade registrada"}
            </p>
          </article>
        </section>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {/* RECENT AUTOMATIONS */}
          <section className="space-y-4 rounded-lg border border-gray-700 p-4 lg:col-span-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="sb1 text-text">
                  Atividade recente
                </h2>

                <p className="r6 mt-1 text-gray-100">
                  Últimas automações criadas.
                </p>
              </div>

              <span className="r7 whitespace-nowrap text-gray-200">
                {recentAutomations.length} de {stats.total}
              </span>
            </div>

            {recentAutomations.length > 0 ? (
              <div className="divide-y divide-gray-700">
                {recentAutomations.map((automation) => {
                  const status = statusConfig[automation.status];
                  const StatusIcon = status.icon;

                  return (
                    <div
                      key={automation.id}
                      className="flex items-center justify-between gap-3 py-4"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-gray-700">
                          <Workflow size={17} className="text-gray-200" />
                        </div>

                        <div className="min-w-0">
                          <p className="sb6 truncate text-text">
                            {automation.name}
                          </p>

                          <p className="r7 mt-1 line-clamp-1 text-gray-100">
                            {automation.description}
                          </p>

                          <div className="mt-2 flex flex-wrap items-center gap-3">
                            <span className="r7 text-gray-200">
                              Criada em {formatDate(automation.createdAt)}
                            </span>

                            <span className={`r7 flex items-center gap-1.5 ${status.color}`}>
                              <StatusIcon size={12} />
                              {status.label}
                            </span>
                          </div>
                        </div>
                      </div>

                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        className="shrink-0"
                        onClick={() =>
                          navigate(`/automations/${automation.id}`)
                        }
                      >
                        Abrir
                        <ArrowRight size={14} />
                      </Button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center py-8 text-center">
                <Workflow size={24} className="text-gray-200" />

                <p className="sb6 mt-3 text-text">
                  Nenhuma automação criada
                </p>

                <p className="r7 mt-1 text-gray-100">
                  Crie sua primeira automação para começar.
                </p>

                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="mt-4"
                  onClick={() => navigate("/automations/new")}
                >
                  <Plus size={14} />
                  Criar automação
                </Button>
              </div>
            )}

            {recentAutomations.length > 0 && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => navigate("/automations")}
              >
                Ver todas as automações
                <ArrowRight size={14} />
              </Button>
            )}
          </section>

          {/* STATUS DISTRIBUTION */}
          <section className="space-y-5 rounded-lg border border-gray-700 p-4">
            <div>
              <h2 className="sb1 text-text">
                Por status
              </h2>

              <p className="r6 mt-1 text-gray-100">
                Distribuição dos fluxos.
              </p>
            </div>

            {stats.total > 0 ? (
              <>
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-gray-700">
                  {statusData.map(({ status, count }) => (
                    <div
                      key={status}
                      className={`${statusConfig[status].bar} transition-all duration-500`}
                      style={{
                        width: `${(count / stats.total) * 100}%`,
                      }}
                    />
                  ))}
                </div>

                <div className="space-y-5">
                  {statusData.map(({ status, count }) => {
                    const config = statusConfig[status];
                    const StatusIcon = config.icon;
                    const percentage = Math.round(
                      (count / stats.total) * 100,
                    );

                    return (
                      <div key={status} className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <StatusIcon
                              size={15}
                              className={config.color}
                            />

                            <span className="r6 text-gray-100">
                              {config.label}
                            </span>
                          </div>

                          <span className="r6 tabular-nums text-text">
                            {count}
                            <span className="ml-1 text-gray-200">
                              ({percentage}%)
                            </span>
                          </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-gray-700">
                          <div
                            className={`${config.bar} h-full rounded-full transition-all duration-500`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <p className="r6 text-gray-200">
                Os dados serão exibidos após a criação de automações.
              </p>
            )}

            <div className="border-t border-gray-700 pt-4">
              <p className="r7 text-gray-200">
                Total de automações
              </p>

              <p className="sb3 mt-1 tabular-nums text-text">
                {stats.total}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );

  // #endregion
}
