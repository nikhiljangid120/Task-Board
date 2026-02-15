"use client";

import ProtectedRoute from "@/components/auth/protected-route";
import { Header } from "@/components/board/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header />
        <main className="flex-1 container py-6 mx-auto">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
