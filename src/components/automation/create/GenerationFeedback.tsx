// File: src/components/automation/GenerationFeedback.tsx

import { AlertCircle, LoaderCircle } from "lucide-react";

export type GenerationStatus = "idle" | "loading" | "success" | "error";

interface GenerationFeedbackProps {
  status: GenerationStatus;
  error?: string;
}

export default function GenerationFeedback({
  status,
  error,
}: GenerationFeedbackProps) {
  if (status === "idle" || status === "success") {
    return null;
  }

  if (status === "loading") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-3 border border-brand-200 bg-background p-4"
      >
        <LoaderCircle
          size={19}
          className="shrink-0 animate-spin text-brand-800"
        />

        <div>
          <p className="sb6 text-base-text">
            Analisando sua solicitação
          </p>

          <p className="r7 mt-1 text-gray-500">
            Identificando gatilhos, condições e ações disponíveis.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-3 border border-red-200 bg-red-50 p-4"
    >
      <AlertCircle
        size={19}
        className="mt-0.5 shrink-0 text-red-600"
      />

      <div>
        <p className="sb6 text-red-700">
          Não foi possível gerar o fluxo
        </p>

        <p className="r6 mt-1 leading-relaxed text-red-600">
          {error}
        </p>
      </div>
    </div>
  );
}
