import { PageContainer } from "@/components/ui/PageContainer";
import { Skeleton } from "@/components/ui/Skeleton";

const PROJECT_SKELETON_KEYS = ["project-1", "project-2", "project-3"] as const;

export default function Loading() {
  return (
    <PageContainer className="py-8 sm:py-12">
      <div
        role="status"
        aria-busy="true"
        aria-label="Carregando página inicial"
        className="flex flex-col gap-16 sm:gap-24"
      >
        {/* Hero skeleton */}
        <section className="w-full">
          <Skeleton className="aspect-video w-full rounded-2xl border border-border" />

          <div className="mt-6 flex flex-col gap-5 sm:mt-8">
            <Skeleton className="h-7 w-48 rounded-full" />

            <div className="flex flex-col gap-2.5">
              <Skeleton className="h-10 w-64 sm:h-12 sm:w-80" />
              <Skeleton className="h-4 w-52" />
              <Skeleton className="h-6 w-full max-w-xl" />
            </div>

            <Skeleton className="h-4 w-72" />

            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <Skeleton className="h-10 w-full rounded-lg sm:w-40" />
              <Skeleton className="h-10 w-full rounded-lg sm:w-44" />
            </div>
          </div>
        </section>

        {/* Featured projects skeleton */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-3.5 w-44" />
            <Skeleton className="h-8 w-64" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECT_SKELETON_KEYS.map((key) => (
              <div
                key={key}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
              >
                <Skeleton className="aspect-video w-full rounded-none" />
                <div className="flex flex-col gap-3 p-5">
                  <Skeleton className="h-3.5 w-10" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
