"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Info } from "lucide-react";
import { toast } from "sonner";
import type { FileRecord } from "@/types";

interface NotRequiredModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  file: FileRecord | null;
  onConfirm: (file: FileRecord, reason: string) => void;
}

export default function NotRequiredModal({
  open,
  onOpenChange,
  file,
  onConfirm,
}: NotRequiredModalProps) {
  const [reason, setReason] = useState("");

  const handleConfirm = () => {
    if (!file) return;
    onConfirm(file, reason);
    onOpenChange(false);
    setReason("");
    toast(
      `${file.fileName} marked as not required for January 2026 cycle.`,
      {
        icon: <span className="text-teal-600">&#8856;</span>,
        duration: 5000,
      }
    );
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) setReason("");
    onOpenChange(nextOpen);
  };

  if (!file) return null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Mark as Not Required</DialogTitle>
        </DialogHeader>

        <Separator />

        {/* Requirement + Due Date */}
        <div className="flex gap-12 py-2">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase">
              Requirement
            </span>
            <span className="text-sm font-medium">{file.fileName}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground uppercase">
              Due Date
            </span>
            <span className="text-sm font-medium">{file.dueDate}</span>
          </div>
        </div>

        {/* Reason */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium">
            Why is this file not required for this cycle?
            <span className="text-red-500">*</span>
          </label>
          <Textarea
            placeholder='E.g., "Audit postponed to Q2 per CFO approval"'
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="resize-none"
            rows={3}
          />
        </div>

        {/* Info Box */}
        <div className="flex gap-3 p-4 rounded-md bg-teal-50 border border-teal-200">
          <Info className="w-5 h-5 text-teal-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-teal-700">
              This action will:
            </p>
            <ul className="mt-1.5 space-y-1 text-sm text-teal-700">
              <li>&bull; Stop alerts for this requirement</li>
              <li>&bull; Mark it as exempt in this cycle</li>
              <li>&bull; Log the reason for audit purposes</li>
              <li>&bull; Can be reversed before cycle ends</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!reason.trim()}
            className="bg-teal-600 hover:bg-teal-700 text-white"
          >
            Mark as Not Required
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
