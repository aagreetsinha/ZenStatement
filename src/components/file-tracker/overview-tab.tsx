"use client";

import { useState } from "react";
import { OVERVIEW_FILES } from "@/lib/mock-data";
import { STATUS_CONFIG, SORT_OPTIONS } from "@/lib/constants";
import type { FileRecord, FileStatus } from "@/types";
import SummaryCards from "./summary-cards";
import StatusBadge from "./status-badge";
import UploadModal from "./upload-modal";
import NotRequiredModal from "./not-required-modal";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  Upload,
  Ban,
} from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_ORDER: FileStatus[] = ["overdue", "pending", "uploaded", "not_required"];

export default function OverviewTab() {
  const [files, setFiles] = useState<FileRecord[]>([...OVERVIEW_FILES]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("urgency");
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    overdue: true,
    pending: true,
    uploaded: false,
    not_required: false,
  });
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [notRequiredModalOpen, setNotRequiredModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<FileRecord | null>(null);

  // Compute summary from live file state
  const summaryData = [
    { label: "ALL FILES", count: files.length, iconName: "CheckCircle2", statusKey: "all" },
    { label: "OVERDUE", count: files.filter((f) => f.status === "overdue").length, iconName: "AlertCircle", statusKey: "overdue" },
    { label: "PENDING", count: files.filter((f) => f.status === "pending").length, iconName: "Hourglass", statusKey: "pending" },
    { label: "UPLOADED", count: files.filter((f) => f.status === "uploaded").length, iconName: "FileCheck", statusKey: "uploaded" },
    { label: "NOT REQUIRED", count: files.filter((f) => f.status === "not_required").length, iconName: "Ban", statusKey: "not_required" },
  ];

  // Group files by status
  const groupedFiles = STATUS_ORDER.reduce((acc, status) => {
    acc[status] = files.filter((f) => f.status === status);
    return acc;
  }, {} as Record<FileStatus, FileRecord[]>);

  // Filter groups if a specific card is selected
  const visibleStatuses =
    activeFilter === "all"
      ? STATUS_ORDER
      : STATUS_ORDER.filter((s) => s === activeFilter);

  const toggleGroup = (status: string) => {
    setExpandedGroups((prev) => ({ ...prev, [status]: !prev[status] }));
  };

  const handleUpload = (file: FileRecord) => {
    setSelectedFile(file);
    setUploadModalOpen(true);
  };

  const handleMarkNotRequired = (file: FileRecord) => {
    setSelectedFile(file);
    setNotRequiredModalOpen(true);
  };

  const handleUploadSuccess = (file: FileRecord) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === file.id
          ? { ...f, status: "uploaded" as FileStatus, uploadDate: new Date().toLocaleString(), uploadedBy: "AG" }
          : f
      )
    );
  };

  const handleNotRequiredConfirm = (file: FileRecord) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === file.id ? { ...f, status: "not_required" as FileStatus } : f
      )
    );
  };

  // Sort files within each group
  const sortFiles = (fileList: FileRecord[]) => {
    if (sortBy === "name") {
      return [...fileList].sort((a, b) => a.fileName.localeCompare(b.fileName));
    }
    if (sortBy === "due_date") {
      return [...fileList].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    }
    return fileList; // urgency = default order
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Cycle Header */}
      <div className="flex items-center justify-between">
        <p className="text-base font-medium">
          <span className="text-muted-foreground">Current Cycle: </span>
          <span className="text-teal-600">1 &ndash; 31 Jan 2026</span>
        </p>
        <span className="text-xs text-muted-foreground">Updated 12 hours ago</span>
      </div>

      {/* Summary Cards */}
      <SummaryCards
        data={summaryData}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      {/* Sort Control */}
      <div className="flex items-center justify-end">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Sort by</span>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="h-8 w-auto gap-2 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  <span>{opt.label}</span>
                  {opt.sublabel && (
                    <span className="text-muted-foreground ml-1">{opt.sublabel}</span>
                  )}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Separator />

      {/* Grouped File Table */}
      <div className="rounded-md border overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[1fr_150px_200px_280px] bg-secondary/50 border-b">
          <div className="px-4 py-3 flex items-center gap-1">
            <span className="text-sm font-medium text-muted-foreground">File Name</span>
            <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="px-4 py-3 flex items-center gap-1 border-l">
            <span className="text-sm font-medium text-muted-foreground">Status</span>
            <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="px-4 py-3 flex items-center gap-1 border-l">
            <span className="text-sm font-medium text-muted-foreground">Due date</span>
            <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="px-4 py-3 flex items-center gap-1 border-l">
            <span className="text-sm font-medium text-muted-foreground">Actions</span>
            <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
        </div>

        {/* Groups */}
        {visibleStatuses.map((status) => {
          const config = STATUS_CONFIG[status];
          const groupFiles = sortFiles(groupedFiles[status]);
          const isExpanded = expandedGroups[status];

          if (groupFiles.length === 0) return null;

          return (
            <div key={status}>
              {/* Group Header */}
              <button
                onClick={() => toggleGroup(status)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors border-b"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                )}
                <span
                  className={cn(
                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
                    config.bgColor,
                    config.textColor
                  )}
                >
                  {config.label}
                </span>
              </button>

              {/* Group Rows */}
              {isExpanded &&
                groupFiles.map((file) => (
                  <div
                    key={file.id}
                    className="grid grid-cols-[1fr_150px_200px_280px] border-b hover:bg-secondary/20 transition-colors"
                  >
                    <div className="px-4 py-3 flex flex-col justify-center">
                      <span className="text-sm">{file.fileName}</span>
                      {file.status === "not_required" && file.daysInfo && (
                        <span className="text-xs text-muted-foreground mt-0.5">
                          {file.daysInfo}
                        </span>
                      )}
                    </div>
                    <div className="px-4 py-3 flex items-center border-l">
                      <StatusBadge status={file.status} />
                    </div>
                    <div className="px-4 py-3 flex flex-col justify-center border-l">
                      {file.status !== "not_required" && (
                        <>
                          <span className="text-sm font-medium">{file.dueDate}</span>
                          {file.daysInfo && (
                            <span className="text-xs text-muted-foreground">{file.daysInfo}</span>
                          )}
                        </>
                      )}
                    </div>
                    <div className="px-2 py-2 flex items-center gap-2 border-l">
                      {file.status !== "uploaded" && file.status !== "not_required" && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-9 gap-1.5 flex-1"
                            onClick={() => handleUpload(file)}
                          >
                            <Upload className="w-3.5 h-3.5" />
                            Upload
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-9 gap-1.5 flex-1"
                            onClick={() => handleMarkNotRequired(file)}
                          >
                            <Ban className="w-3.5 h-3.5" />
                            Mark N/R
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          );
        })}
      </div>

      {/* Modals */}
      <UploadModal
        open={uploadModalOpen}
        onOpenChange={setUploadModalOpen}
        file={selectedFile}
        onSuccess={handleUploadSuccess}
      />
      <NotRequiredModal
        open={notRequiredModalOpen}
        onOpenChange={setNotRequiredModalOpen}
        file={selectedFile}
        onConfirm={handleNotRequiredConfirm}
      />
    </div>
  );
}
