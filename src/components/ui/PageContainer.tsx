import type { ElementType, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export interface PageContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

export function PageContainer({ children, className, as: Component = "main" }: PageContainerProps) {
  return (
    <Component className={twMerge("mx-auto w-full max-w-[1040px] flex-1 px-5 sm:px-6", className)}>
      {children}
    </Component>
  );
}
