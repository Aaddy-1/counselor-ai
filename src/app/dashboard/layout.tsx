// src/app/(dashboard)/layout.tsx
import { DashboardNav } from "@/components/dashboard-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <DashboardNav />
      <main className="flex-1 bg-white">
        <header className="h-16 border-b flex items-center justify-between px-8 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">
            Workspace / Students
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300" />
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}