// File: src/components/automation/AIPrompt.tsx

import { Bot, Sparkles } from "lucide-react";

import PromptSuggestions from "./PromptSuggestions";

import { Button } from "@/components/ui/Button";

interface AIPromptProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const suggestions = [
  "Quando um pedido ultrapassar R$ 5.000, solicite aprovação do gerente.",
  "Quando um pedido for atualizado, notifique o responsável comercial.",
  "Quando um pedido mudar de status, envie uma notificação interna.",
];

export default function AIPrompt({
  prompt,
  onPromptChange,
  onGenerate,
  isLoading,
}: AIPromptProps) {
  const maxLength = 1000;

  return (
    <section className="space-y-5 rounded-xl bg-gray-700 p-4 sm:p-5">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/10 text-blue-300">
          <Bot size={18} />
        </div>

        <div className="min-w-0 space-y-0.5">
          <h2 className="sb6 text-text">
            Descreva sua automação
          </h2>

          <p className="r7 text-gray-100">
            Explique o processo que deseja automatizar.
          </p>
        </div>
      </div>

      {/* PROMPT INPUT */}
      <div className="space-y-2.5">
        <label
          htmlFor="automation-prompt"
          className="m7 block text-text"
        >
          O que você gostaria que acontecesse?
        </label>

        <div className="rounded-lg border border-gray-700/70 bg-gray-900/70 transition-colors focus-within:border-blue-400/50 focus-within:ring-2 focus-within:ring-blue-400/10">
          <textarea
            id="automation-prompt"
            value={prompt}
            onChange={(event) => onPromptChange(event.target.value)}
            placeholder="Ex.: Quando um pedido ultrapassar R$ 5.000, solicite aprovação do gerente e notifique o responsável comercial..."
            rows={5}
            maxLength={maxLength}
            disabled={isLoading}
            className="r7 min-h-32 w-full resize-y bg-transparent p-3.5 leading-relaxed text-text outline-none placeholder:text-gray-400 disabled:cursor-not-allowed disabled:opacity-50 sm:p-4"
          />

          <div className="flex items-center justify-between gap-3 border-t border-gray-700/50 px-3.5 py-2.5 sm:px-4">
            <p className="r7 text-gray-100">
              Seja específico sobre condições e ações.
            </p>

            <span className="r7 shrink-0 tabular-nums text-gray-100">
              {prompt.length}/{maxLength}
            </span>
          </div>
        </div>
      </div>

      {/* SUGGESTIONS */}
      <PromptSuggestions
        suggestions={suggestions}
        onSelect={onPromptChange}
        disabled={isLoading}
      />

      {/* FOOTER */}
      <div className="flex flex-col gap-3 border-t border-gray-700/60 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex max-w-sm items-start gap-2">
          <Sparkles
            size={13}
            className="mt-0.5 shrink-0 text-blue-300"
          />

          <p className="r7 leading-relaxed text-gray-100">
            Geração simulada localmente. Nenhuma integração ou ação real será executada.
          </p>
        </div>

        <Button
          type="button"
          size="sm"
          variant="primary"
          disabled={!prompt.trim() || isLoading}
          onClick={onGenerate}
          className="w-full shrink-0 rounded-lg px-4 sm:w-auto"
        >
          {isLoading ? (
            <>
              <Sparkles size={15} className="animate-pulse" />
              Analisando descrição...
            </>
          ) : (
            <>
              <Sparkles size={15} />
              Gerar automação
            </>
          )}
        </Button>
      </div>
    </section>
  );
}
