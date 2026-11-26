import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Page-width wrapper used by every section (max width 1320px at the base scale, 16/24px gutters).
 * In rem so it grows with the fluid root font-size on wide screens (see globals.css).
 */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[82.5rem] px-4 sm:px-6", className)} {...props} />;
}
