import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { Profile } from "@/types";

export interface HeroSectionProps {
  profile: Pick<
    Profile,
    "name" | "role" | "slogan" | "location" | "availability" | "availabilityDetail" | "photos"
  >;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const { name, role, slogan, location, availability, availabilityDetail, photos } = profile;

  return (
    <section aria-labelledby="hero-heading" className="w-full">
      {/* Banner ilustrado emoldurado */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-surface-subtle">
        <Image
          src={photos.banner}
          alt={`Banner ilustrado de ${name}`}
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 1040px) 100vw, 1040px"
          className="object-cover object-center"
        />
      </div>

      {/* Conteúdo editorial */}
      <div className="mt-6 flex flex-col gap-5 sm:mt-8">
        <div>
          <StatusBadge label={availability} />
        </div>

        <div className="flex flex-col gap-2.5">
          <h1
            id="hero-heading"
            className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl"
          >
            {name}
          </h1>
          <p className="font-mono text-sm uppercase tracking-[0.06em] text-accent">{role}</p>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-secondary">{slogan}</p>
        </div>

        <p className="inline-flex flex-wrap items-center gap-2 text-sm text-ink-muted">
          <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-ink-muted" />
          <span>
            {location} · {availabilityDetail.workModesSummary}
          </span>
        </p>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
          <Button href="/projects" tone="accent" className="w-full sm:w-auto">
            <span>Ver projetos</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href="/contact" tone="outline" className="w-full sm:w-auto">
            Entrar em contato
          </Button>
        </div>
      </div>
    </section>
  );
}
