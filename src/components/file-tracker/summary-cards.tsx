"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  AlertCircle,
  Hourglass,
  FileCheck,
  Ban,
  FileText,
  Clock,
  FileX,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  CheckCircle2,
  AlertCircle,
  Hourglass,
  FileCheck,
  Ban,
  FileText,
  Clock,
  FileX,
};

interface SummaryCardData {
  label: string;
  count: number;
  iconName: string;
  statusKey: string;
}

interface SummaryCardsProps {
  data: SummaryCardData[];
  activeFilter: string;
  onFilterChange: (statusKey: string) => void;
}

export default function SummaryCards({
  data,
  activeFilter,
  onFilterChange,
}: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
      {data.map((card) => {
        const Icon = ICON_MAP[card.iconName];
        const isActive = activeFilter === card.statusKey;

        return (
          <Card
            key={card.statusKey}
            onClick={() => onFilterChange(card.statusKey)}
            className={cn(
              "cursor-pointer transition-all",
              isActive
                ? "border-2 border-teal-600 shadow-md"
                : "border shadow-none"
            )}
          >
            <CardContent className="p-0">
              <div className="flex items-center justify-between pt-3 px-3 sm:pt-5 sm:px-5">
                <span className="text-xs sm:text-sm font-medium text-foreground truncate">
                  {card.label}
                </span>
                {Icon && (
                  <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
                )}
              </div>
              <div className="px-3 pb-3 pt-1 sm:px-5 sm:pb-5 sm:pt-2">
                <span
                  className={cn(
                    "text-2xl sm:text-3xl font-semibold",
                    card.statusKey === "overdue" && "text-red-500",
                    card.statusKey === "missed" && "text-red-500"
                  )}
                >
                  {card.count}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
