import React from "react"
import { Sidebar } from '@/components/sidebar';
import { BottomNav } from '@/components/bottom-nav';

export default function VaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 lg:flex-1 pb-20 lg:pb-0">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
