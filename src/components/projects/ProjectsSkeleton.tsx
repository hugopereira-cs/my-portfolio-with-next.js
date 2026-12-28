import { Skeleton } from "@/components/ui/Skeleton";

const SKELETON_CHIPS = [
  { id: "chip-all", width: "w-20" },
  { id: "chip-1", width: "w-28" },
  { id: "chip-2", width: "w-24" },
  { id: "chip-3", width: "w-28" },
  { id: "chip-4", width: "w-20" },
  { id: "chip-5", width: "w-24" },
];

const SKELETON_CARDS = ["project-1", "project-2", "project-3", "project-4"];

export function ProjectsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Skeleton className="h-4 w-44" />
        <div className="flex items-center gap-2 overflow-hidden sm:flex-wrap" aria-hidden="true">
          {SKELETON_CHIPS.map((chip) => (
            <Skeleton key={chip.id} className={`h-8 shrink-0 rounded-lg ${chip.width}`} />
          ))}
        </div>
      </div>

      <Skeleton className="h-4 w-28" />

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SKELETON_CARDS.map((card) => (
          <li key={card}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface">
              <Skeleton className="aspect-video w-full rounded-none border-b border-border" />

              <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                <div>
                  <Skeleton className="h-7 w-3/4" />
                  <div className="mt-2.5 space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                </div>

                <ul className="flex flex-wrap gap-1.5" aria-hidden="true">
                  <li>
                    <Skeleton className="h-6 w-16 rounded-md" />
                  </li>
                  <li>
                    <Skeleton className="h-6 w-20 rounded-md" />
                  </li>
                  <li>
                    <Skeleton className="h-6 w-14 rounded-md" />
                  </li>
                </ul>

                <ul className="space-y-2" aria-hidden="true">
                  <li>
                    <Skeleton className="h-4 w-4/5" />
                  </li>
                  <li>
                    <Skeleton className="h-4 w-3/5" />
                  </li>
                  <li>
                    <Skeleton className="h-4 w-2/3" />
                  </li>
                </ul>

                <div className="mt-auto flex flex-wrap gap-2.5 border-t border-border pt-4">
                  <Skeleton className="h-9 w-32 rounded-lg" />
                  <Skeleton className="h-9 w-28 rounded-lg" />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
