

'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AppSidebar />
        <SidebarInset>
            <div className="relative p-4 sm:p-6 lg:p-8">
                <div className="relative z-10">
                    {children}
                </div>
            </div>
        </SidebarInset>
      </div>
      <Toaster />
    </SidebarProvider>
  );
}
