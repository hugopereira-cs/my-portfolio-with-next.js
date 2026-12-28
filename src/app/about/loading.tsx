import { PageContainer } from "@/components/ui/PageContainer";
import { Skeleton } from "@/components/ui/Skeleton";

export default function AboutLoading() {
  return (
    <PageContainer className="py-10 sm:py-14">
      <div role="status" aria-busy="true" aria-label="Carregando página sobre">
        <header className="mb-10 space-y-3 sm:mb-12">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-52 sm:h-11 sm:w-64" />
          <Skeleton className="h-5 w-full max-w-md" />
        </header>

        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
            <Skeleton className="h-40 w-40 shrink-0 rounded-2xl sm:h-48 sm:w-48" />
            <div className="w-full space-y-4">
              <div className="flex flex-wrap gap-4 border-b border-border pb-4">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-44" />
              </div>
              <div className="space-y-2.5">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 sm:mt-16">
          <div className="mb-8 space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-8 w-44" />
          </div>

          <div className="space-y-6">
            {["group-1", "group-2", "group-3"].map((group) => (
              <div key={group} className="space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-3.5 w-6" />
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                  {["item-1", "item-2", "item-3", "item-4"].map((item) => (
                    <Skeleton key={item} className="h-13.5 w-full rounded-xl" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 sm:mt-16">
          <div className="mb-8 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-52" />
          </div>

          <div className="space-y-6">
            <Skeleton className="h-28 w-full rounded-2xl" />
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5 sm:px-6">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-28" />
              </div>
              <div className="divide-y divide-border">
                {["course-1", "course-2", "course-3", "course-4"].map((course) => (
                  <div
                    key={course}
                    className="flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <Skeleton className="h-4 w-3/4 max-w-md" />
                    <Skeleton className="h-5 w-24" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14 sm:mt-16">
          <div className="mb-8 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-60" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-2.5">
              {["lang-1", "lang-2", "lang-3"].map((lang) => (
                <Skeleton key={lang} className="h-14 w-full rounded-xl" />
              ))}
            </div>
            <Skeleton className="h-52 w-full rounded-2xl" />
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
