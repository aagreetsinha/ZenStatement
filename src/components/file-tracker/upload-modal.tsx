"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Upload,
  CheckCircle2,
  AlertTriangle,
  FileSpreadsheet,
  Loader2,
} from "lucide-react";
import type { FileRecord, UploadModalState } from "@/types";

interface UploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  file: FileRecord | null;
  onSuccess: (file: FileRecord) => void;
}

export default function UploadModal({
  open,
  onOpenChange,
  file,
  onSuccess,
}: UploadModalProps) {
  const [modalState, setModalState] = useState<UploadModalState>("initial");
  const [progress, setProgress] = useState(0);
  const [selectedFileName, setSelectedFileName] = useState("");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetModal = useCallback(() => {
    setModalState("initial");
    setProgress(0);
    setSelectedFileName("");
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  useEffect(() => {
    if (!open) resetModal();
  }, [open, resetModal]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleFileSelect = () => {
    setSelectedFileName("monthly_revenue_jan2026.csv");
  };

  const handleUpload = () => {
    setModalState("uploading");
    setProgress(0);

    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    timeoutRef.current = setTimeout(() => {
      if (intervalRef.current) clearInterval(intervalRef.current);

      if (Math.random() < 0.1) {
        setProgress(50);
        setModalState("failure");
      } else {
        setProgress(100);
        setModalState("success");
        if (file) onSuccess(file);
      }
    }, 2000);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) resetModal();
    onOpenChange(nextOpen);
  };

  if (!file) return null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {modalState === "success" && (
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            )}
            {modalState === "failure" && (
              <AlertTriangle className="w-5 h-5 text-red-500" />
            )}
            {modalState === "initial" && "Upload File"}
            {modalState === "uploading" && "Uploading File..."}
            {modalState === "success" && "File Uploaded Successfully"}
            {modalState === "failure" && "File Upload Failed"}
          </DialogTitle>
        </DialogHeader>

        <Separator />

        {/* Requirement + Due Date */}
        {modalState === "initial" && (
          <>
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

            {/* Drop zone */}
            <div
              onClick={handleFileSelect}
              className="flex flex-col items-center gap-3 p-10 rounded-md border-2 border-dashed border-border cursor-pointer hover:border-teal-600/50 hover:bg-teal-50/30 transition-colors"
            >
              <Upload className="w-8 h-8 text-muted-foreground" />
              <div className="text-center">
                <p className="text-sm">
                  Drop your files here or{" "}
                  <span className="font-semibold text-teal-600 hover:underline">
                    browse
                  </span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Accepted formats: PDF, Excel (.xlsx, .xls), Word (.docx)
                </p>
                <p className="text-sm text-muted-foreground">
                  Maximum size: 25MB
                </p>
              </div>
            </div>

            {selectedFileName && (
              <div className="flex items-center gap-3 p-3 rounded-md border bg-secondary/30">
                <FileSpreadsheet className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-teal-700">
                    {selectedFileName}
                  </p>
                  <p className="text-xs text-muted-foreground">7 KB</p>
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="flex flex-col gap-1.5">
              <Label className="text-sm font-medium">Notes (Optional)</Label>
              <Textarea
                placeholder='E.g., "Revised numbers after CFO review"'
                className="resize-none"
                rows={2}
              />
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleUpload}
                disabled={!selectedFileName}
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                Upload File
              </Button>
            </div>
          </>
        )}

        {/* Uploading State */}
        {modalState === "uploading" && (
          <>
            <div className="flex items-center gap-3 p-3 rounded-md border">
              <FileSpreadsheet className="w-8 h-8 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">{selectedFileName}</p>
                <p className="text-xs text-muted-foreground">7 KB</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={progress} className="flex-1" />
              <span className="text-xs text-muted-foreground w-10 text-right">
                {progress}%
              </span>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                Cancel
              </Button>
              <Button disabled className="bg-teal-600 text-white">
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Uploading...
              </Button>
            </div>
          </>
        )}

        {/* Success State */}
        {modalState === "success" && (
          <>
            <div className="flex items-center gap-3 p-3 rounded-md border">
              <FileSpreadsheet className="w-8 h-8 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">{selectedFileName}</p>
                <p className="text-xs text-muted-foreground">7 KB</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={100} className="flex-1 [&>div]:bg-teal-600" />
              <span className="text-xs text-muted-foreground w-10 text-right">
                100%
              </span>
            </div>
            <div className="flex justify-end pt-2">
              <Button
                onClick={() => handleOpenChange(false)}
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                Done
              </Button>
            </div>
          </>
        )}

        {/* Failure State */}
        {modalState === "failure" && (
          <>
            <div className="flex items-center gap-3 p-3 rounded-md border">
              <FileSpreadsheet className="w-8 h-8 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-red-600">
                  {selectedFileName}
                </p>
                <p className="text-xs text-muted-foreground">7 KB</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={50} className="flex-1 [&>div]:bg-red-500" />
              <span className="text-xs text-muted-foreground w-10 text-right">
                50%
              </span>
            </div>
            <p className="text-sm text-red-600 font-medium">
              File size exceeds 25 MB limit
            </p>
            <p className="text-sm text-muted-foreground">
              Please compress the file or upload a smaller version.
            </p>
            <div className="flex justify-end pt-2">
              <Button
                onClick={() => {
                  resetModal();
                }}
                className="bg-teal-600 hover:bg-teal-700 text-white"
              >
                Try Again
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
