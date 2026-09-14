import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * A3: 1280px maximum, 64px page margin on desktop and 20px on mobile. Those three numbers
 * appear here and nowhere else.
 */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-page px-5 md:px-16", className)}>
      {children}
    </Tag>
  );
}
