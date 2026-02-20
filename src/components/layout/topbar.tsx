"use client";

import { Bell, ChevronDown, Store } from "lucide-react";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 h-14 bg-white border-b border-border flex items-center justify-between px-4 sm:px-6">
      {/* Left */}
      <div className="flex items-center pl-10 lg:pl-0">
        <span className="text-sm font-semibold text-foreground tracking-wide">
          MENSA BRANDS
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Marketplace selector */}
        <button className="flex items-center gap-1.5 px-2.5 py-1.5 bg-secondary rounded-sm text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors">
          <Store className="w-4 h-4" />
          <span className="hidden sm:inline">Amazon</span>
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
        </button>

        {/* Notification bell */}
        <button className="relative p-1.5 rounded-md hover:bg-secondary transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Avatar */}
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-sm font-medium text-foreground">
          AG
        </div>
      </div>
    </header>
  );
}
