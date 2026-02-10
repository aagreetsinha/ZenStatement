"use client";

import { useState } from "react";
import { HISTORY_RECORDS, HISTORY_SUMMARY } from "@/lib/mock-data";
import { HISTORY_STATUS_CONFIG, HISTORY_SORT_OPTIONS } from "@/lib/constants";
import SummaryCards from "./summary-cards";
import DateRangePicker from "./date-range-picker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  Download,
  Eye,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { HistoryRecord } from "@/types";

const PRE_CHECKED = new Set(["h3", "h5"]); // GST Filing Summary, TDS Working Sheet

export default function HistoryTab() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set(PRE_CHECKED));
  const [sortBy, setSortBy] = useState("recent");

  const filteredRecords = HISTORY_RECORDS.filter((r) => {
    if (searchQuery && !r.fileName.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (activeFilter !== "all" && r.status !== activeFilter) {
      return false;
    }
    return true;
  });

  // Sort records
  const sortedRecords = [...filteredRecords].sort((a, b) => {
    if (sortBy === "recent") {
      return (b.uploadDate || "").localeCompare(a.uploadDate || "");
    }
    if (sortBy === "oldest") {
      return (a.uploadDate || "").localeCompare(b.uploadDate || "");
    }
    if (sortBy === "name") {
      return a.fileName.localeCompare(b.fileName);
    }
    return 0;
  });

  const toggleRow = (id: string) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === filteredRecords.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(filteredRecords.map((r) => r.id)));
    }
  };

  const getStatusBadge = (status: HistoryRecord["status"]) => {
    const config = HISTORY_STATUS_CONFIG[status];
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
  };

  const isIndeterminate =
    selectedRows.size > 0 && selectedRows.size < sortedRecords.length;

  const handleExport = () => {
    const count = selectedRows.size;
    toast.success(`${count} file${count !== 1 ? "s" : ""} exported successfully`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Date Range Picker */}
      <DateRangePicker />

      {/* Summary Cards */}
      <SummaryCards
        data={HISTORY_SUMMARY}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      {/* Controls Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2" onClick={handleExport}>
            <Download className="w-4 h-4" />
            Export Selected Files
          </Button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-8 h-9 w-56"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground border px-1 rounded">
              /
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Sort by</span>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="h-8 w-auto gap-2 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {HISTORY_SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Flat Table */}
      <div className="rounded-md border overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[40px_1fr_150px_180px_200px] bg-secondary/50 border-b">
          <div className="px-3 py-3 flex items-center">
            <Checkbox
              checked={isIndeterminate ? "indeterminate" : selectedRows.size === sortedRecords.length && sortedRecords.length > 0}
              onCheckedChange={toggleAll}
            />
          </div>
          <div className="px-4 py-3 flex items-center gap-1">
            <span className="text-sm font-medium text-muted-foreground">FILE NAME</span>
            <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="px-4 py-3 flex items-center gap-1 border-l">
            <span className="text-sm font-medium text-muted-foreground">STATUS</span>
            <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="px-4 py-3 flex items-center gap-1 border-l">
            <span className="text-sm font-medium text-muted-foreground">UPLOAD DATE / TIME</span>
            <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="px-4 py-3 flex items-center gap-1 border-l">
            <span className="text-sm font-medium text-muted-foreground">ACTIONS</span>
            <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
        </div>

        {/* Rows */}
        {sortedRecords.map((record) => (
          <div
            key={record.id}
            className="grid grid-cols-[40px_1fr_150px_180px_200px] border-b hover:bg-secondary/20 transition-colors"
          >
            <div className="px-3 py-3 flex items-center">
              <Checkbox
                checked={selectedRows.has(record.id)}
                onCheckedChange={() => toggleRow(record.id)}
              />
            </div>
            <div className="px-4 py-3 flex flex-col justify-center">
              <span className="text-sm">
                {searchQuery ? (
                  <span dangerouslySetInnerHTML={{__html: record.fileName.replace(new RegExp(`(${searchQuery})`, "gi"), "<mark style='background-color: #fef08a; font-weight: 500'>$1</mark>")}} />
                ) : (
                  record.fileName
                )}
              </span>
              {record.reason && (
                <span className="text-xs text-muted-foreground">
                  Reason: &quot;{record.reason}&quot;
                </span>
              )}
            </div>
            <div className="px-4 py-3 flex items-center border-l">
              {getStatusBadge(record.status)}
            </div>
            <div className="px-4 py-3 flex flex-col justify-center border-l">
              {record.uploadDate ? (
                <>
                  <span className="text-sm">{record.uploadDate}</span>
                  <span className="text-xs text-muted-foreground">
                    {record.uploadTime}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-sm text-muted-foreground">-</span>
                  <span className="text-xs text-muted-foreground">-</span>
                </>
              )}
            </div>
            <div className="px-4 py-3 flex items-center gap-3 border-l">
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-muted-foreground">
                <Eye className="w-3.5 h-3.5" />
                View
              </Button>
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-muted-foreground">
                <Download className="w-3.5 h-3.5" />
                Download
              </Button>
            </div>
          </div>
        ))}

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-4 border-t">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Rows per page</span>
            <Select defaultValue="10">
              <SelectTrigger className="h-8 w-auto gap-2 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <span className="text-sm text-muted-foreground">Page 1 of 68</span>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" className="w-8 h-8">
              <ChevronsLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="w-8 h-8">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="w-8 h-8">
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="w-8 h-8">
              <ChevronsRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
