// File: src/components/automation/edit/ValidationSummary.tsx

import {
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

interface ValidationSummaryProps {
  errors: string[];
}

export default function ValidationSummary({
  errors,
}: ValidationSummaryProps) {
  const isValid = errors.length === 0;

  return (
    <section className="space-y-5 rounded-lg border border-gray-700 bg-base-background p-5">
      <header className="flex items-center gap-2">
        <ShieldCheck size={19} className="text-gray-100" />

        <h2 className="sb5 text-text">
          Revisão e validação
        </h2>
      </header>

      <div className="space-y-3">
        {isValid ? (
          <div className="flex items-start gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/5 p-3 text-emerald-400">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            <span className="r6 font-medium">
              Todas as etapas passaram pela validação.
            </span>
          </div>
        ) : (
          errors.map((error) => (
            <div
              key={error}
              className="flex items-start gap-2 rounded-lg border border-red-400/20 bg-red-400/5 p-3 text-red-400"
            >
              <AlertTriangle size={18} className="mt-0.5 shrink-0" />
              <p className="r6">{error}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
