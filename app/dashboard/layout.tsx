"use client";

import { AuthProvider } from "@/contexts/AuthContext";
import DashboardNav from "@/components/DashboardNav";
import SidebarNav from "@/components/SidebarNav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <DashboardNav />
        
        <div className="flex-1 flex">
          {/* Sidebar - Hidden on mobile, visible on desktop */}
          <aside className="hidden lg:block w-64 border-r border-slate-200 bg-white p-6">
            <SidebarNav />
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}
