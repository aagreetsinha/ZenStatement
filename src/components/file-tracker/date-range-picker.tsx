"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { ChevronDown } from "lucide-react";
import { format, subMonths, startOfYear, endOfYear } from "date-fns";
import { cn } from "@/lib/utils";
import type { DateRange } from "react-day-picker";

const PRESETS = [
  { label: "Last 3 Months", value: "3m" },
  { label: "Last 6 Months", value: "6m" },
  { label: "Last 12 Months", value: "12m" },
  { label: "Current Year (2026)", value: "cy" },
  { label: "Previous Year (2025)", value: "py" },
  { label: "Custom Range", value: "custom" },
];

export default function DateRangePicker() {
  const [open, setOpen] = useState(false);
  const [activePreset, setActivePreset] = useState("3m");
  const [dateRange, setDateRange] = useState<DateRange>({
    from: new Date(2025, 10, 1), // Nov 1 2025
    to: new Date(2026, 0, 31), // Jan 31 2026
  });
  const [tempRange, setTempRange] = useState<DateRange>(dateRange);

  const handlePreset = (value: string) => {
    setActivePreset(value);
    const now = new Date(2026, 1, 10); // Feb 10, 2026

    switch (value) {
      case "3m":
        setTempRange({ from: subMonths(now, 3), to: now });
        break;
      case "6m":
        setTempRange({ from: subMonths(now, 6), to: now });
        break;
      case "12m":
        setTempRange({ from: subMonths(now, 12), to: now });
        break;
      case "cy":
        setTempRange({ from: startOfYear(now), to: now });
        break;
      case "py":
        setTempRange({
          from: startOfYear(new Date(2025, 0, 1)),
          to: endOfYear(new Date(2025, 0, 1)),
        });
        break;
      case "custom":
        break;
    }
  };

  const handleApply = () => {
    setDateRange(tempRange);
    setOpen(false);
  };

  const displayText = dateRange.from && dateRange.to
    ? `${format(dateRange.from, "MMM d yyyy")} – ${format(dateRange.to, "MMM d yyyy")}`
    : "Select date range";

  const presetLabel = PRESETS.find((p) => p.value === activePreset)?.label || "";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className="inline-flex items-stretch border rounded-sm overflow-hidden">
        <div className="flex flex-col items-start justify-center px-4 py-2">
          <span className="text-xs text-muted-foreground">{displayText}</span>
          <span className="text-sm font-medium">{presetLabel}</span>
        </div>
        <Separator orientation="vertical" className="h-auto" />
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="px-3 rounded-none h-auto hover:bg-secondary/50"
          >
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
      </div>
      <PopoverContent className="w-auto p-0 max-w-[95vw]" align="start">
        <div className="flex flex-col sm:flex-row">
          {/* Preset Sidebar */}
          <div className="flex flex-row sm:flex-col gap-1 p-3 border-b sm:border-b-0 sm:border-r sm:min-w-[180px] overflow-x-auto sm:overflow-x-visible">
            {PRESETS.map((preset) => (
              <button
                key={preset.value}
                onClick={() => handlePreset(preset.value)}
                className={cn(
                  "text-left px-3 py-2 text-sm rounded-md transition-colors",
                  activePreset === preset.value
                    ? "bg-secondary font-medium border-l-2 border-teal-600"
                    : "hover:bg-secondary/50"
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Calendar */}
          <div className="p-3">
            <Calendar
              mode="range"
              selected={tempRange}
              onSelect={(range) => {
                if (range) {
                  setTempRange(range);
                  setActivePreset("custom");
                }
              }}
              numberOfMonths={2}
              defaultMonth={new Date(2025, 11)} // December 2025
            />

            <Separator className="my-3" />

            {/* Footer */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {tempRange.from && tempRange.to
                  ? `${format(tempRange.from, "MMM d, yyyy")} – ${format(tempRange.to, "MMM d, yyyy")}`
                  : "Select a range"}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleApply}
                  className="bg-teal-600 hover:bg-teal-700 text-white"
                >
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
