import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/ui/PageContainer";

export default function NotFound() {
  return (
    <PageContainer className="flex flex-col justify-center py-16 sm:py-24">
      <div className="flex max-w-xl flex-col gap-5 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
          <span className="font-medium text-accent">404</span>
          <span aria-hidden="true">·</span>
          <span>Página não encontrada</span>
        </p>

        <div className="flex flex-col gap-2.5">
          <h1 className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl">
            Este endereço não existe
          </h1>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            O conteúdo que você tentou acessar pode ter mudado de lugar ou o link pode estar
            incorreto.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <Button href="/" tone="accent" className="w-full sm:w-auto">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar para a Home</span>
          </Button>
          <Button href="/projects" tone="outline" className="w-full sm:w-auto">
            Ver projetos
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
