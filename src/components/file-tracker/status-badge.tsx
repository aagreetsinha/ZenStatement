import { cn } from "@/lib/utils";
import { STATUS_CONFIG } from "@/lib/constants";
import type { FileStatus } from "@/types";

interface StatusBadgeProps {
  status: FileStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
        config.bgColor,
        config.textColor
      )}
    >
      {config.label}
    </span>
  );
}
