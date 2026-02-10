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
      <SheetContent className="w-[400px] sm:w-[400px] overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Customize Alerts</SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-6 mt-6">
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
                    <SelectTrigger className="h-7 w-auto text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="8am">8:00 AM</SelectItem>
                      <SelectItem value="9am">9:00 AM</SelectItem>
                      <SelectItem value="10am">10:00 AM</SelectItem>
                    </SelectContent>
                  </Select>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="weekly" id="email-weekly" />
                <Label htmlFor="email-weekly" className="font-normal flex items-center gap-2">
                  Weekly digest on
                  <Select defaultValue="monday">
                    <SelectTrigger className="h-7 w-auto text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monday">Monday</SelectItem>
                      <SelectItem value="wednesday">Wednesday</SelectItem>
                      <SelectItem value="friday">Friday</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="9am">
                    <SelectTrigger className="h-7 w-auto text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="8am">8:00 AM</SelectItem>
                      <SelectItem value="9am">9:00 AM</SelectItem>
                      <SelectItem value="10am">10:00 AM</SelectItem>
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
            <div className="flex items-center space-x-2">
              <Checkbox
                id="quiet-hours"
                checked={quietHours}
                onCheckedChange={(c) => setQuietHours(!!c)}
              />
              <Label htmlFor="quiet-hours" className="font-normal flex items-center gap-2">
                Don&apos;t send email notifications between
                <Select defaultValue="10pm">
                  <SelectTrigger className="h-7 w-auto text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9pm">9:00 PM</SelectItem>
                    <SelectItem value="10pm">10:00 PM</SelectItem>
                    <SelectItem value="11pm">11:00 PM</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="7am">
                  <SelectTrigger className="h-7 w-auto text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="6am">6:00 AM</SelectItem>
                    <SelectItem value="7am">7:00 AM</SelectItem>
                    <SelectItem value="8am">8:00 AM</SelectItem>
                  </SelectContent>
                </Select>
              </Label>
            </div>
          </div>

          <Separator />

          {/* Action Buttons */}
          <Button variant="outline" className="w-full" onClick={handleReset}>
            Reset to Smart Defaults
          </Button>
          <Button variant="outline" className="w-full" onClick={handleTestEmail}>
            Send Test Email
          </Button>

          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
              onClick={handleSave}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
