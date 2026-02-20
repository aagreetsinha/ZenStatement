export const STATUS_CONFIG = {
  overdue: {
    label: "OVERDUE",
    textColor: "text-red-600",
    bgColor: "bg-red-100",
    borderColor: "border-red-200",
  },
  pending: {
    label: "PENDING",
    textColor: "text-orange-600",
    bgColor: "bg-orange-100",
    borderColor: "border-orange-200",
  },
  uploaded: {
    label: "UPLOADED",
    textColor: "text-green-600",
    bgColor: "bg-green-100",
    borderColor: "border-green-200",
  },
  not_required: {
    label: "NOT REQUIRED",
    textColor: "text-gray-500",
    bgColor: "bg-gray-100",
    borderColor: "border-gray-200",
  },
} as const;

export const HISTORY_STATUS_CONFIG = {
  late_upload: {
    label: "LATE UPLOAD",
    textColor: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  uploaded: {
    label: "UPLOADED",
    textColor: "text-green-600",
    bgColor: "bg-green-100",
  },
  missed: {
    label: "MISSED",
    textColor: "text-red-600",
    bgColor: "bg-red-100",
  },
  not_required: {
    label: "NOT REQUIRED",
    textColor: "text-gray-500",
    bgColor: "bg-gray-100",
  },
} as const;

export const SORT_OPTIONS = [
  { label: "Urgency", sublabel: "(Default)", value: "urgency" },
  { label: "Due Date", sublabel: "", value: "due_date" },
  { label: "Name (A-Z)", sublabel: "", value: "name" },
];

export const HISTORY_SORT_OPTIONS = [
  { label: "Most Recent", value: "recent" },
  { label: "Oldest First", value: "oldest" },
  { label: "Name (A-Z)", value: "name" },
];
