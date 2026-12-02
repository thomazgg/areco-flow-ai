
// File: src/components/automation/edit/AuditLog.tsx

import { Clock3 } from "lucide-react";

import type { Automation } from "@/data/automations";

interface AuditLogProps {
  automation: Automation;
}

export default function AuditLog({ automation }: AuditLogProps) {
  const events = [...automation.auditEvents].reverse();

  return (
    <section className="space-y-5 rounded-lg border border-gray-700 bg-base-background p-5">
      <header className="flex items-center gap-2">
        <Clock3 size={18} className="text-gray-200" />

        <h2 className="sb5 text-text">
          Histórico de auditoria
        </h2>
      </header>

      {events.length === 0 ? (
        <p className="r6 text-gray-100">
          Nenhum evento registrado.
        </p>
      ) : (
        <div className="space-y-5">
          {events.map((event) => (
            <div key={event.id} className="flex gap-3">
              <div className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-400" />

              <div className="min-w-0">
                <p className="r6 font-medium text-text">
                  {event.summary}
                </p>

                <p className="r7 mt-1 text-gray-200">
                  {event.actor} ·{" "}
                  {new Date(event.timestamp).toLocaleString("pt-BR")}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
