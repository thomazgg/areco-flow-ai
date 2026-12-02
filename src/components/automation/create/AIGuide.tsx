// File: src/components/automation/create/AIGuide.tsx

import { ShieldCheck, UserRoundCheck } from "lucide-react";

export default function AIGuide() {
  return (
    <aside className="space-y-4 rounded-xl bg-gray-700 p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/10">
          <ShieldCheck size={16} className="text-blue-300" />
        </div>

        <h2 className="sb7 text-text">
          Você mantém o controle
        </h2>
      </div>

      <p className="r7 leading-relaxed text-gray-100">
        A IA propõe uma estrutura com base na sua descrição. Antes da
        publicação, você poderá revisar e editar cada etapa do fluxo.
      </p>

      <div className="h-px bg-gray-700/60" />

      <div className="flex items-start gap-2.5">
        <UserRoundCheck
          size={15}
          className="mt-0.5 shrink-0 text-gray-100"
        />

        <p className="r7 leading-relaxed text-gray-100">
          Nenhuma automação será publicada ou executada sem sua confirmação.
        </p>
      </div>
    </aside>
  );
}
