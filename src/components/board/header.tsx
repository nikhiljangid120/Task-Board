"use client";

import { useAuthStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { LogOut, Layout } from "lucide-react";
import { ActivityLog } from "./activity-log";

export function Header() {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tight bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          <Layout className="h-7 w-7 text-blue-500" />
          <span>TaskBoard</span>
        </div>
        
        <div className="flex items-center gap-4">
          <ActivityLog />
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-sm font-medium">{user?.email?.split('@')[0]}</span>
            <span className="text-xs text-muted-foreground">{user?.email}</span>
          </div>
          <Button variant="secondary" size="sm" onClick={() => logout()} className="hover:bg-red-500/10 hover:text-red-500 transition-colors">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
