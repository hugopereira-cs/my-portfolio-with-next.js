import { ProjectsSkeleton } from "@/components/projects/ProjectsSkeleton";
import { PageContainer } from "@/components/ui/PageContainer";
import { Skeleton } from "@/components/ui/Skeleton";

export default function ProjectsLoading() {
  return (
    <PageContainer className="py-10 sm:py-14">
      <div role="status" aria-busy="true" aria-label="Carregando projetos">
        <header className="mb-8 border-b border-border pb-8 sm:mb-10">
          <SkeletonHeading />
        </header>
        <ProjectsSkeleton />
      </div>
    </PageContainer>
  );
}

function SkeletonHeading() {
  return (
    <div className="space-y-2.5">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-9 w-64 sm:h-10 sm:w-80" />
      <Skeleton className="h-5 w-full max-w-2xl" />
    </div>
  );
}
