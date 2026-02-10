import { FileRecord, HistoryRecord } from "@/types";

export const OVERVIEW_FILES: FileRecord[] = [
  // Overdue (3)
  { id: "f1", fileName: "Monthly Revenue Report", status: "overdue", dueDate: "5 Feb 2026", daysInfo: "5 days late" },
  { id: "f2", fileName: "Accounts Payable Summary", status: "overdue", dueDate: "5 Feb 2026", daysInfo: "5 days late" },
  { id: "f3", fileName: "Employee Expense Reimbursements", status: "overdue", dueDate: "6 Feb 2026", daysInfo: "4 days late" },
  // Pending (7)
  { id: "f4", fileName: "Vendor Payment Logs", status: "pending", dueDate: "11 Feb 2026", daysInfo: "Tomorrow" },
  { id: "f5", fileName: "Bank Reconciliation", status: "pending", dueDate: "15 Feb 2026", daysInfo: "In 6 days" },
  { id: "f6", fileName: "Petty Cash Statement", status: "pending", dueDate: "16 Feb 2026", daysInfo: "In 7 days" },
  { id: "f7", fileName: "Inventory Valuation Report", status: "pending", dueDate: "18 Feb 2026", daysInfo: "In 9 days" },
  { id: "f8", fileName: "Revenue Recognition Schedule", status: "pending", dueDate: "20 Feb 2026", daysInfo: "In 11 days" },
  { id: "f9", fileName: "Accounts Receivable Aging", status: "pending", dueDate: "22 Feb 2026", daysInfo: "In 13 days" },
  { id: "f10", fileName: "Budget vs Actual Report", status: "pending", dueDate: "25 Feb 2026", daysInfo: "In 16 days" },
  // Uploaded (17)
  { id: "f11", fileName: "GST Filing Summary", status: "uploaded", dueDate: "6 Feb 2026", daysInfo: "On time", uploadDate: "6 Feb 2026, 07:07", uploadedBy: "Amit G." },
  { id: "f12", fileName: "Payroll Register", status: "uploaded", dueDate: "6 Feb 2026", daysInfo: "On time", uploadDate: "6 Feb 2026, 20:07", uploadedBy: "Priya S." },
  { id: "f13", fileName: "TDS Working Sheet", status: "uploaded", dueDate: "6 Feb 2026", daysInfo: "On time", uploadDate: "6 Feb 2026, 17:20", uploadedBy: "Rahul M." },
  { id: "f14", fileName: "Statutory Audit Docs", status: "uploaded", dueDate: "6 Feb 2026", daysInfo: "On time", uploadDate: "6 Feb 2026, 12:45", uploadedBy: "Amit G." },
  { id: "f15", fileName: "Purchase Register", status: "uploaded", dueDate: "5 Feb 2026", daysInfo: "On time", uploadDate: "5 Feb 2026, 09:30", uploadedBy: "Priya S." },
  { id: "f16", fileName: "Sales Register", status: "uploaded", dueDate: "5 Feb 2026", daysInfo: "On time", uploadDate: "5 Feb 2026, 10:15", uploadedBy: "Rahul M." },
  { id: "f17", fileName: "Credit Note Summary", status: "uploaded", dueDate: "4 Feb 2026", daysInfo: "On time", uploadDate: "4 Feb 2026, 14:00", uploadedBy: "Amit G." },
  { id: "f18", fileName: "Debit Note Summary", status: "uploaded", dueDate: "4 Feb 2026", daysInfo: "On time", uploadDate: "4 Feb 2026, 14:30", uploadedBy: "Priya S." },
  { id: "f19", fileName: "Balance Sheet Draft", status: "uploaded", dueDate: "3 Feb 2026", daysInfo: "On time", uploadDate: "3 Feb 2026, 16:00", uploadedBy: "Rahul M." },
  { id: "f20", fileName: "Trial Balance", status: "uploaded", dueDate: "3 Feb 2026", daysInfo: "On time", uploadDate: "3 Feb 2026, 11:45", uploadedBy: "Amit G." },
  { id: "f21", fileName: "Cash Flow Statement", status: "uploaded", dueDate: "2 Feb 2026", daysInfo: "On time", uploadDate: "2 Feb 2026, 09:00", uploadedBy: "Priya S." },
  { id: "f22", fileName: "Fixed Asset Register", status: "uploaded", dueDate: "2 Feb 2026", daysInfo: "On time", uploadDate: "2 Feb 2026, 10:30", uploadedBy: "Rahul M." },
  { id: "f23", fileName: "Depreciation Schedule", status: "uploaded", dueDate: "1 Feb 2026", daysInfo: "On time", uploadDate: "1 Feb 2026, 08:00", uploadedBy: "Amit G." },
  { id: "f24", fileName: "Inter-company Transfer Log", status: "uploaded", dueDate: "1 Feb 2026", daysInfo: "On time", uploadDate: "1 Feb 2026, 09:15", uploadedBy: "Priya S." },
  { id: "f25", fileName: "Tax Payment Challan", status: "uploaded", dueDate: "31 Jan 2026", daysInfo: "On time", uploadDate: "31 Jan 2026, 17:00", uploadedBy: "Rahul M." },
  { id: "f26", fileName: "PF/ESI Remittance", status: "uploaded", dueDate: "31 Jan 2026", daysInfo: "On time", uploadDate: "31 Jan 2026, 15:30", uploadedBy: "Amit G." },
  { id: "f27", fileName: "Professional Tax Receipt", status: "uploaded", dueDate: "31 Jan 2026", daysInfo: "On time", uploadDate: "31 Jan 2026, 14:00", uploadedBy: "Priya S." },
  // Not Required (3)
  { id: "f28", fileName: "Quarterly Audit Report", status: "not_required", dueDate: "10 Feb 2026", daysInfo: "", reason: "Audit postponed to Q2 per CFO approval" },
  { id: "f29", fileName: "Expense Ledger", status: "not_required", dueDate: "12 Feb 2026", daysInfo: "", reason: "No expenses this cycle" },
  { id: "f30", fileName: "Interim Dividend Docs", status: "not_required", dueDate: "15 Feb 2026", daysInfo: "", reason: "Board decided to skip interim dividend" },
];

export const HISTORY_RECORDS: HistoryRecord[] = [
  { id: "h1", fileName: "Monthly Revenue Report", status: "late_upload", uploadDate: "5 Feb 2026", uploadTime: "15:07" },
  { id: "h2", fileName: "Bank Reconciliation", status: "late_upload", uploadDate: "15 Feb 2026", uploadTime: "10:20" },
  { id: "h3", fileName: "GST Filing Summary", status: "uploaded", uploadDate: "6 Feb 2026", uploadTime: "07:07" },
  { id: "h4", fileName: "Payroll Register", status: "uploaded", uploadDate: "6 Feb 2026", uploadTime: "20:07" },
  { id: "h5", fileName: "TDS Working Sheet", status: "uploaded", uploadDate: "6 Feb 2026", uploadTime: "17:20" },
  { id: "h6", fileName: "Statutory Audit Docs", status: "uploaded", uploadDate: "6 Feb 2026", uploadTime: "12:45" },
  { id: "h7", fileName: "Accounts Payable Summary", status: "missed", uploadDate: "5 Feb 2026", uploadTime: "13:35" },
  { id: "h8", fileName: "Expense Ledger", status: "not_required", reason: "No expenses this cycle" },
  { id: "h9", fileName: "Vendor Payment Logs", status: "late_upload", uploadDate: "15 Feb 2026", uploadTime: "19:50" },
  { id: "h10", fileName: "Employee Expense Reimbursements", status: "late_upload", uploadDate: "15 Feb 2026", uploadTime: "21:20" },
];

export const OVERVIEW_SUMMARY = [
  { label: "ALL FILES", count: 30, iconName: "CheckCircle2", statusKey: "all" },
  { label: "OVERDUE", count: 3, iconName: "AlertCircle", statusKey: "overdue" },
  { label: "PENDING", count: 7, iconName: "Hourglass", statusKey: "pending" },
  { label: "UPLOADED", count: 17, iconName: "FileCheck", statusKey: "uploaded" },
  { label: "NOT REQUIRED", count: 3, iconName: "Ban", statusKey: "not_required" },
];

export const HISTORY_SUMMARY = [
  { label: "ALL FILES", count: 680, iconName: "FileText", statusKey: "all" },
  { label: "UPLOADED", count: 340, iconName: "FileCheck", statusKey: "uploaded" },
  { label: "LATE UPLOADS", count: 34, iconName: "Clock", statusKey: "late_upload" },
  { label: "ON TIME", count: 299, iconName: "CheckCircle2", statusKey: "on_time" },
  { label: "MISSED", count: 7, iconName: "FileX", statusKey: "missed" },
];
