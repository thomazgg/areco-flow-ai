// File: src/components/automation/create/PromptExamples.tsx

import { Button } from "@/components/ui/Button";
import { ArrowUpRight, MessageSquareText } from "lucide-react";

interface PromptExamplesProps {
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

const examples = [
  {
    label: "Aprovação de pedidos",
    prompt:
      "Quando um pedido ultrapassar R$ 5.000, solicite aprovação do gerente e notifique o responsável comercial.",
  },
  {
    label: "Notificação de pedidos",
    prompt:
      "Quando um novo pedido for criado, notifique o responsável comercial.",
  },
  {
    label: "Atualização de pedidos",
    prompt:
      "Quando um pedido for atualizado, solicite aprovação do gerente.",
  },
];

export default function PromptExamples({
  onSelect,
  disabled = false,
}: PromptExamplesProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2">
        <MessageSquareText
          size={14}
          className="text-gray-100"
        />

        <h2 className="m7 text-text">
          Experimente um exemplo
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {examples.map((example) => (
          <Button
            key={example.label}
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={() => onSelect(example.prompt)}
          >
            <span className="r7">
              {example.label}
            </span>

            <ArrowUpRight
              size={13}
              className="shrink-0 text-gray-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Button>
        ))}
      </div>
    </section>
  );
}
