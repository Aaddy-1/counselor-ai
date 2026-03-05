// src/app/(dashboard)/layout.tsx
import { ReactNode } from "react";
import { Search } from "lucide-react";
import Link from "next/link";
import { SidebarNav } from "@/components/sidebar-nav";
import { ThemeToggle } from "@/components/theme-toggle";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-background hidden md:flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-border">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            GlobalCounsel
          </h1>
        </div>

        <SidebarNav />

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
              JS
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">Jane Smith</p>
              <p className="text-xs text-muted-foreground truncate">
                test@agency.com
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search students or records..."
              className="w-full pl-10 pr-4 py-2 bg-muted border border-input rounded-md text-sm focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-foreground/70 hover:text-foreground">
              Support
            </button>
            <div className="h-4 w-[1px] bg-border" />
            <ThemeToggle />
            <div className="w-8 h-8 rounded-full bg-muted" />{" "}
            {/* Placeholder for user avatar */}
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
