import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Centres content and applies the page gutters (20px / 32px / 40px). */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-300 px-5 md:px-8 lg:px-10",
        className,
      )}
      {...props}
    />
  );
}
