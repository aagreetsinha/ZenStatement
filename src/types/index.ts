export type FileStatus = "overdue" | "pending" | "uploaded" | "not_required";

export type UploadModalState = "initial" | "uploading" | "success" | "failure";

export interface FileRecord {
  id: string;
  fileName: string;
  status: FileStatus;
  dueDate: string;
  daysInfo: string;
  uploadDate?: string;
  uploadedBy?: string;
  reason?: string;
}

export interface HistoryRecord {
  id: string;
  fileName: string;
  status: "late_upload" | "uploaded" | "missed" | "not_required";
  uploadDate?: string;
  uploadTime?: string;
  reason?: string;
}

export interface SummaryCardData {
  label: string;
  count: number;
  iconName: string;
  statusKey: string;
}
