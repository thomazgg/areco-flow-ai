// File: src/pages/NotFoundPage.tsx

import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-gray-900 text-text flex items-center justify-center px-6">
      <section className="flex flex-col items-center text-center">
        <span className="text-7xl font-semibold tracking-tighter text-brand-400">
          404
        </span>

        <h1 className="mt-5 text-xl font-semibold">
          Página não encontrada
        </h1>

        <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-100">
          A página que você está procurando não existe ou foi movida.
          Verifique o endereço ou retorne ao dashboard.
        </p>

        <Link to="/dashboard" className="mt-8">
          <Button variant="outline" size="md">
            <ArrowLeft size={16} />
            Voltar ao dashboard
          </Button>
        </Link>
      </section>
    </main>
  );
}
