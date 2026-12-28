import { PageContainer } from "@/components/ui/PageContainer";
import { Skeleton } from "@/components/ui/Skeleton";

export default function ContactLoading() {
  return (
    <PageContainer className="py-10 sm:py-14">
      <div role="status" aria-busy="true" aria-label="Carregando página de contato">
        <header className="mb-10 space-y-3 sm:mb-12">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-56 sm:h-11 sm:w-64" />
          <Skeleton className="h-5 w-full max-w-xl" />
        </header>

        <div className="space-y-5">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 sm:p-7 lg:col-span-7">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-xl" />
                  <div className="space-y-1.5">
                    <Skeleton className="h-3.5 w-16" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <Skeleton className="h-7 w-72 max-w-full" />
                <Skeleton className="h-4 w-full max-w-md" />
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Skeleton className="h-9 w-32 rounded-lg" />
                <Skeleton className="h-9 w-28 rounded-lg" />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-7 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-10 w-10 rounded-xl" />
                  <Skeleton className="h-6 w-40 rounded-full" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-40" />
                  <Skeleton className="h-6 w-36" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <Skeleton className="h-4 w-44" />
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {["channel-1", "channel-2"].map((channel) => (
              <div
                key={channel}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-xl" />
                    <Skeleton className="h-3.5 w-20" />
                  </div>
                  <Skeleton className="h-4 w-4 rounded-full" />
                </div>
                <div className="mt-5 space-y-2">
                  <Skeleton className="h-6 w-40" />
                  <Skeleton className="h-4 w-full max-w-xs" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
