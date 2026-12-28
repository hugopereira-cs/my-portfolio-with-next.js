import { twMerge } from "tailwind-merge";
import type { Course } from "@/types";

export interface CourseRowProps {
  index: number;
  course: Course;
  className?: string;
}

export function CourseRow({ index, course, className }: CourseRowProps) {
  const formattedIndex = String(index).padStart(2, "0");

  return (
    <li
      className={twMerge(
        "flex flex-col gap-2 px-5 py-3.5 transition-colors hover:bg-surface-subtle/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6",
        className
      )}
    >
      <div className="flex min-w-0 items-baseline gap-3.5">
        <span className="w-6 shrink-0 font-mono text-xs tabular-nums text-ink-muted">
          {formattedIndex}
        </span>
        <span className="text-sm font-medium leading-snug text-ink sm:text-[0.9375rem]">
          {course.name}
        </span>
      </div>

      <div className="flex items-center gap-3 pl-9.5 sm:shrink-0 sm:pl-0">
        <span className="inline-flex items-center rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-xs text-ink-secondary">
          {course.platform}
        </span>
        <span className="min-w-11 text-right font-mono text-xs tabular-nums text-ink-muted">
          {course.hours}h
        </span>
      </div>
    </li>
  );
}
