import { cn } from "@/lib/utils";
import type { ActivityItem } from "../types";

type ActivityCardProps = ActivityItem & { className?: string };

/** A small floating "notification" that decorates the hero illustration. */
export function ActivityCard({
  title,
  detail,
  live,
  className,
}: ActivityCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-card px-4 py-2.5 text-left whitespace-nowrap shadow-float",
        className,
      )}
    >
      <p className="flex items-center gap-1.5 text-[15px] font-medium text-foreground">
        {live && <span className="size-2 rounded-full bg-highlight" />}
        {title}
      </p>
      <p className="text-[13px] text-muted-foreground">{detail}</p>
    </div>
  );
}
