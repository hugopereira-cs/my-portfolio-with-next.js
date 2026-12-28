"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/ui/PageContainer";

export default function GlobalError({
  reset,
}: {
  error?: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PageContainer className="flex flex-col justify-center py-16 sm:py-24">
      <div className="flex max-w-xl flex-col gap-5 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
          <span className="font-medium text-accent">Erro</span>
          <span aria-hidden="true">·</span>
          <span>Falha inesperada</span>
        </p>

        <div className="flex flex-col gap-2.5">
          <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl">
            Algo deu errado
          </h1>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            Não foi possível carregar esta página no momento. Tente novamente ou retorne para a
            página inicial.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <Button type="button" onClick={reset} tone="accent" className="w-full sm:w-auto">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Tentar novamente</span>
          </Button>
          <Button href="/" tone="outline" className="w-full sm:w-auto">
            Voltar para a Home
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
