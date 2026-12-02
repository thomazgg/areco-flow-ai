// File: src/components/automation/create/CreateAutomationHeader.tsx

import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function CreateAutomationHeader() {
  return (
    <header className="space-y-5">
      <Link
        to="/dashboard"
        className="group inline-flex items-center gap-2 text-gray-100 transition-colors hover:text-text"
      >
        <ArrowLeft
          size={14}
          className="transition-transform group-hover:-translate-x-1"
        />

        <span className="r7">
          Voltar ao dashboard
        </span>
      </Link>

      <div className="flex items-start gap-3.5">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="m7 uppercase tracking-[0.14em] text-blue-300">
              AI Workflow Builder
            </span>

            <span className="size-1 rounded-full bg-gray-500" />

            <span className="r7 text-gray-100">
              Novo fluxo
            </span>
          </div>

          <h1 className="h3 text-text">
            Criar automação
          </h1>

          <p className="r7 max-w-xl leading-relaxed text-gray-100">
            Transforme a descrição do seu processo em um fluxo automatizado.
            A IA estrutura as etapas para você revisar e personalizar.
          </p>
        </div>
      </div>
    </header>
  );
}
