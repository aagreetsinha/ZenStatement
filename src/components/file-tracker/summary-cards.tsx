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
    <div className="grid grid-cols-5 gap-4">
      {data.map((card) => {
        const Icon = ICON_MAP[card.iconName];
        const isActive = activeFilter === card.statusKey;

        return (
          <Card
            key={card.statusKey}
            onClick={() => onFilterChange(card.statusKey)}
            className={cn(
              "cursor-pointer transition-all hover:shadow-sm",
              isActive
                ? "border-2 border-dashed border-teal-600 shadow-sm"
                : "border"
            )}
          >
            <CardContent className="p-0">
              <div className="flex items-center justify-between pt-5 px-5">
                <span className="text-sm font-medium text-foreground">
                  {card.label}
                </span>
                {Icon && (
                  <Icon className="w-4 h-4 text-muted-foreground" />
                )}
              </div>
              <div className="px-5 pb-5 pt-2">
                <span
                  className={cn(
                    "text-3xl font-semibold",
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
