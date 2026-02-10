"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const DIGEST_TIMES = [
  { value: "6am", label: "6:00 AM" },
  { value: "7am", label: "7:00 AM" },
  { value: "8am", label: "8:00 AM" },
  { value: "9am", label: "9:00 AM" },
  { value: "12pm", label: "12:00 PM" },
  { value: "5pm", label: "5:00 PM" },
  { value: "8pm", label: "8:00 PM" },
];

const WEEKDAYS = [
  { value: "monday", label: "Monday" },
  { value: "tuesday", label: "Tuesday" },
  { value: "wednesday", label: "Wednesday" },
  { value: "thursday", label: "Thursday" },
  { value: "friday", label: "Friday" },
];

const QUIET_START_TIMES = [
  { value: "8pm", label: "8:00 PM" },
  { value: "9pm", label: "9:00 PM" },
  { value: "10pm", label: "10:00 PM" },
  { value: "11pm", label: "11:00 PM" },
];

const QUIET_END_TIMES = [
  { value: "6am", label: "6:00 AM" },
  { value: "7am", label: "7:00 AM" },
  { value: "8am", label: "8:00 AM" },
  { value: "9am", label: "9:00 AM" },
];

interface CustomizeAlertsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CustomizeAlertsSheet({
  open,
  onOpenChange,
}: CustomizeAlertsSheetProps) {
  const [emailFrequency, setEmailFrequency] = useState("daily");
  const [earlyWarning, setEarlyWarning] = useState(true);
  const [urgentReminder, setUrgentReminder] = useState(true);
  const [finalReminder, setFinalReminder] = useState(true);
  const [overdueAlerts, setOverdueAlerts] = useState(true);
  const [showBadge, setShowBadge] = useState(true);
  const [desktopNotifs, setDesktopNotifs] = useState(true);
  const [quietHours, setQuietHours] = useState(true);

  const handleSave = () => {
    toast.success("Alert settings saved successfully.");
    onOpenChange(false);
  };

  const handleReset = () => {
    setEmailFrequency("daily");
    setEarlyWarning(true);
    setUrgentReminder(true);
    setFinalReminder(true);
    setOverdueAlerts(true);
    setShowBadge(true);
    setDesktopNotifs(true);
    setQuietHours(true);
    toast("Settings reset to smart defaults.");
  };

  const handleTestEmail = () => {
    toast.success("Test email sent to your inbox.");
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[400px] sm:w-[400px] flex flex-col p-0">
        <SheetHeader className="px-6 pt-6 pb-0">
          <SheetTitle>Customize Alerts</SheetTitle>
        </SheetHeader>

        <Separator className="mt-4" />

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="flex flex-col gap-6">
            {/* Email Notifications */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Email Notifications
              </h4>
              <RadioGroup value={emailFrequency} onValueChange={setEmailFrequency}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="disabled" id="email-disabled" />
                  <Label htmlFor="email-disabled" className="font-normal">
                    Disabled
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="daily" id="email-daily" />
                  <Label htmlFor="email-daily" className="font-normal flex items-center gap-2">
                    Daily digest at
                    <Select defaultValue="9am">
                      <SelectTrigger className="h-7 w-auto text-xs rounded-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DIGEST_TIMES.map((t) => (
                          <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="weekly" id="email-weekly" />
                  <Label htmlFor="email-weekly" className="font-normal flex items-center gap-2 flex-wrap">
                    Weekly digest on
                    <Select defaultValue="monday">
                      <SelectTrigger className="h-7 w-auto text-xs rounded-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {WEEKDAYS.map((d) => (
                          <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select defaultValue="9am">
                      <SelectTrigger className="h-7 w-auto text-xs rounded-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {DIGEST_TIMES.map((t) => (
                          <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            {/* Individual Alerts */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Individual Alerts
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="early-warning"
                    checked={earlyWarning}
                    onCheckedChange={(c) => setEarlyWarning(!!c)}
                  />
                  <Label htmlFor="early-warning" className="font-normal">
                    Early warning{" "}
                    <span className="text-muted-foreground">(1 week before due date)</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="urgent-reminder"
                    checked={urgentReminder}
                    onCheckedChange={(c) => setUrgentReminder(!!c)}
                  />
                  <Label htmlFor="urgent-reminder" className="font-normal">
                    Urgent reminder{" "}
                    <span className="text-muted-foreground">(3 days before due date)</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="final-reminder"
                    checked={finalReminder}
                    onCheckedChange={(c) => setFinalReminder(!!c)}
                  />
                  <Label htmlFor="final-reminder" className="font-normal">
                    Final reminder{" "}
                    <span className="text-muted-foreground">(On due date)</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="overdue-alerts"
                    checked={overdueAlerts}
                    onCheckedChange={(c) => setOverdueAlerts(!!c)}
                  />
                  <Label htmlFor="overdue-alerts" className="font-normal">
                    Overdue alerts{" "}
                    <span className="text-muted-foreground">(Daily until resolved)</span>
                  </Label>
                </div>
              </div>
            </div>

            <Separator />

            {/* In-App Notifications */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                In-App Notifications
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="show-badge"
                    checked={showBadge}
                    onCheckedChange={(c) => setShowBadge(!!c)}
                  />
                  <Label htmlFor="show-badge" className="font-normal">
                    Show badge on pending count
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="desktop-notifs"
                    checked={desktopNotifs}
                    onCheckedChange={(c) => setDesktopNotifs(!!c)}
                  />
                  <Label htmlFor="desktop-notifs" className="font-normal">
                    Desktop notifications
                  </Label>
                </div>
              </div>
            </div>

            <Separator />

            {/* Quiet Hours */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Quiet Hours
              </h4>
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="quiet-hours"
                  checked={quietHours}
                  onCheckedChange={(c) => setQuietHours(!!c)}
                  className="mt-0.5"
                />
                <div className="flex flex-col gap-2">
                  <Label htmlFor="quiet-hours" className="font-normal leading-normal">
                    Don&apos;t send email notifications between
                  </Label>
                  <div className="flex items-center gap-2">
                    <Select defaultValue="10pm">
                      <SelectTrigger className="h-7 w-auto text-xs rounded-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {QUIET_START_TIMES.map((t) => (
                          <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select defaultValue="7am">
                      <SelectTrigger className="h-7 w-auto text-xs rounded-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {QUIET_END_TIMES.map((t) => (
                          <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <Button variant="outline" className="w-full rounded-sm" onClick={handleReset}>
              Reset to Smart Defaults
            </Button>
            <Button variant="outline" className="w-full rounded-sm" onClick={handleTestEmail}>
              Send Test Email
            </Button>
          </div>
        </div>

        {/* Sticky Footer with Divider */}
        <Separator />
        <div className="flex gap-2 px-6 py-4">
          <Button
            variant="outline"
            className="flex-1 rounded-sm"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 bg-teal-600 hover:bg-teal-700 text-white rounded-sm"
            onClick={handleSave}
          >
            Save Changes
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
