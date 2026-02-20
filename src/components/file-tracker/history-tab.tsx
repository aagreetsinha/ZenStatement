"use client";

import { useState, useMemo } from "react";
import { HISTORY_RECORDS, HISTORY_SUMMARY } from "@/lib/mock-data";
import { HISTORY_STATUS_CONFIG, HISTORY_SORT_OPTIONS } from "@/lib/constants";
import SummaryCards from "./summary-cards";
import DateRangePicker from "./date-range-picker";
import { Badge } from "@/components/ui/badge";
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

const PRE_CHECKED = new Set(["h3", "h5"]);
const ROWS_PER_PAGE_OPTIONS = [10, 20, 50];

function parseDate(dateStr: string | undefined): number {
  if (!dateStr) return 0;
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? 0 : d.getTime();
}

function escapeRegex(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightMatch(text: string, query: string) {
  if (!query) return text;
  const escaped = escapeRegex(query);
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={i} className="bg-yellow-200 font-medium rounded-sm px-0.5">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function HistoryTab() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set(PRE_CHECKED));
  const [sortBy, setSortBy] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filteredRecords = useMemo(() =>
    HISTORY_RECORDS.filter((r) => {
      if (searchQuery && !r.fileName.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (activeFilter !== "all" && r.status !== activeFilter) {
        return false;
      }
      return true;
    }),
    [searchQuery, activeFilter]
  );

  const sortedRecords = useMemo(() => {
    const sorted = [...filteredRecords];
    switch (sortBy) {
      case "recent":
        return sorted.sort((a, b) => parseDate(b.uploadDate) - parseDate(a.uploadDate));
      case "oldest":
        return sorted.sort((a, b) => parseDate(a.uploadDate) - parseDate(b.uploadDate));
      case "name":
        return sorted.sort((a, b) => a.fileName.localeCompare(b.fileName));
      default:
        return sorted;
    }
  }, [filteredRecords, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sortedRecords.length / rowsPerPage));
  const paginatedRecords = sortedRecords.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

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
      <Badge
        variant="secondary"
        className={cn(
          "rounded-sm text-xs font-semibold border-transparent",
          config.bgColor,
          config.textColor
        )}
      >
        {config.label}
      </Badge>
    );
  };

  const isIndeterminate =
    selectedRows.size > 0 && selectedRows.size < sortedRecords.length;

  const handleExport = () => {
    const count = selectedRows.size;
    if (count === 0) {
      toast.error("No files selected for export.");
      return;
    }
    toast.success(`${count} file${count !== 1 ? "s" : ""} exported successfully.`);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleFilterChange = (statusKey: string) => {
    setActiveFilter(statusKey);
    setCurrentPage(1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Date Range Picker */}
      <DateRangePicker />

      {/* Summary Cards */}
      <SummaryCards
        data={HISTORY_SUMMARY}
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      {/* Controls Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
          {selectedRows.size > 0 && (
            <Button variant="outline" size="sm" className="gap-2 rounded-sm" onClick={handleExport}>
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export Selected Files ({selectedRows.size})</span>
              <span className="sm:hidden">Export ({selectedRows.size})</span>
            </Button>
          )}
          <div className="relative w-full sm:w-56">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search"
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-9 pr-8 h-9 rounded-sm"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground border px-1 rounded-sm hidden sm:inline">
              /
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Sort by</span>
          <Select value={sortBy} onValueChange={handleSortChange}>
            <SelectTrigger className="h-8 w-auto gap-2 text-xs rounded-sm">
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

      {/* Table */}
      <div className="overflow-x-auto">
        <div className="min-w-[700px]">
          {/* Header */}
          <div className="grid grid-cols-[40px_1fr_130px_160px_180px] bg-secondary/50 border-b">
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
              <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">UPLOAD DATE</span>
              <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
            <div className="px-4 py-3 flex items-center gap-1 border-l sticky right-0 z-10 bg-muted">
              <span className="text-sm font-medium text-muted-foreground">ACTIONS</span>
              <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
          </div>

          {/* Rows */}
          {paginatedRecords.map((record) => (
            <div
              key={record.id}
              className="group grid grid-cols-[40px_1fr_130px_160px_180px] border-b hover:bg-secondary/20 transition-colors"
            >
              <div className="px-3 py-3 flex items-center">
                <Checkbox
                  checked={selectedRows.has(record.id)}
                  onCheckedChange={() => toggleRow(record.id)}
                />
              </div>
              <div className="px-4 py-3 flex flex-col justify-center">
                <span className="text-sm">
                  {highlightMatch(record.fileName, searchQuery)}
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
                  <span className="text-sm text-muted-foreground">-</span>
                )}
              </div>
              <div className="px-2 py-2 flex items-center gap-2 border-l sticky right-0 z-10 bg-white group-hover:bg-secondary/20 transition-colors">
                <Button variant="ghost" size="sm" className="h-9 gap-1.5 flex-1 text-xs text-muted-foreground rounded-sm">
                  <Eye className="w-3.5 h-3.5" />
                  View
                </Button>
                <Button variant="ghost" size="sm" className="h-9 gap-1.5 flex-1 text-xs text-muted-foreground rounded-sm">
                  <Download className="w-3.5 h-3.5" />
                  Download
                </Button>
              </div>
            </div>
          ))}

          {paginatedRecords.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              No records found.
            </div>
          )}

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-4 border-t gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Rows per page</span>
              <Select value={String(rowsPerPage)} onValueChange={(v) => { setRowsPerPage(Number(v)); setCurrentPage(1); }}>
                <SelectTrigger className="h-8 w-auto gap-2 text-xs rounded-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROWS_PER_PAGE_OPTIONS.map((n) => (
                    <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <span className="text-sm text-muted-foreground">Page {currentPage} of {totalPages}</span>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" className="w-8 h-8 rounded-sm" disabled={currentPage === 1} onClick={() => setCurrentPage(1)}>
                <ChevronsLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="w-8 h-8 rounded-sm" disabled={currentPage === 1} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="w-8 h-8 rounded-sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}>
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="w-8 h-8 rounded-sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage(totalPages)}>
                <ChevronsRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
