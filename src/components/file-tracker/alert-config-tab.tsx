"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CheckSquare, Settings } from "lucide-react";
import CustomizeAlertsSheet from "./customize-alerts-sheet";

export default function AlertConfigTab() {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {/* Smart Alerts Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-md bg-green-50">
                <CheckSquare className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Smart Alerts Active</h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Your notifications are automatically optimized based on best practices.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 shrink-0"
              onClick={() => setSheetOpen(true)}
            >
              <Settings className="w-4 h-4" />
              Customize Alerts
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Email Notifications */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Email Notifications
        </h3>
        <div>
          <p className="text-sm font-semibold">Daily digest at 9:00 AM</p>
          <p className="text-sm text-muted-foreground">
            Summary of pending items and recent uploads
          </p>
        </div>
      </div>

      <Separator />

      {/* Individual Alerts */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Individual Alerts
        </h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold">Early warning</p>
            <p className="text-sm text-muted-foreground">1 week before due date</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Urgent reminder</p>
            <p className="text-sm text-muted-foreground">3 days before due date</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Final reminder</p>
            <p className="text-sm text-muted-foreground">On due date</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Overdue alerts</p>
            <p className="text-sm text-muted-foreground">Daily until resolved</p>
          </div>
        </div>
      </div>

      <Separator />

      {/* In-App Notifications */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          In-App Notifications
        </h3>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold">Badge on pending count</p>
            <p className="text-sm text-muted-foreground">
              Red indicator when items are overdue
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold">Desktop notifications</p>
            <p className="text-sm text-muted-foreground">
              Browser permission granted
            </p>
          </div>
        </div>
      </div>

      {/* Sheet */}
      <CustomizeAlertsSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </div>
  );
}
