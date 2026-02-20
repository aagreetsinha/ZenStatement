"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  BarChart3,
  FileSearch,
  FileText,
  FolderOpen,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Upload,
  Users,
  X,
} from "lucide-react";

const financialOverviewItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Users, label: "Customers" },
  { icon: FileText, label: "Report" },
];

const dataManagementItems = [
  { icon: Upload, label: "Uploads", active: false },
  { icon: FileSearch, label: "File Tracker", active: true },
  { icon: FolderOpen, label: "Open Items", active: false },
  { icon: Settings, label: "Integrations", active: false },
  { icon: BarChart3, label: "B/1 Analytics", active: false },
];

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-4">
        <Image src="/zen-logo-full.svg" alt="Zen Settlement" width={140} height={32} />
        <button
          className="lg:hidden p-1 rounded-sm hover:bg-secondary"
          onClick={() => setMobileOpen(false)}
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col flex-1 px-3 gap-6 overflow-y-auto">
        {/* Financial Overview */}
        <div className="flex flex-col gap-1">
          <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Financial Overview
          </p>
          {financialOverviewItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className="w-full justify-start h-9 px-3 font-normal text-sm text-muted-foreground hover:text-foreground"
            >
              <item.icon className="w-4 h-4 mr-3" />
              {item.label}
            </Button>
          ))}
        </div>

        {/* Data Management */}
        <div className="flex flex-col gap-1">
          <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Data Management
          </p>
          {dataManagementItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              className={`w-full justify-start h-9 px-3 font-normal text-sm ${
                item.active
                  ? "bg-teal-50 text-teal-600 border-l-2 border-teal-600 rounded-l-none hover:bg-teal-50 hover:text-teal-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <item.icon className="w-4 h-4 mr-3" />
              {item.label}
            </Button>
          ))}
        </div>
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4">
        <Separator className="mb-3" />
        <Button
          variant="ghost"
          className="w-full justify-start h-9 px-3 font-normal text-sm text-muted-foreground hover:text-foreground"
        >
          <HelpCircle className="w-4 h-4 mr-3" />
          Help & Support
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start h-9 px-3 font-normal text-sm text-muted-foreground hover:text-foreground"
        >
          <LogOut className="w-4 h-4 mr-3" />
          Logout
        </Button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        className="lg:hidden fixed top-3 left-3 z-50 p-2 rounded-sm bg-white border shadow-sm"
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`lg:hidden fixed left-0 top-0 h-screen w-[260px] bg-white border-r border-border flex flex-col z-50 transition-transform duration-200 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[220px] bg-white border-r border-border flex-col z-40">
        {sidebarContent}
      </aside>
    </>
  );
}
