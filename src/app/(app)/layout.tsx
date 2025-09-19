

'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';
import React, { useEffect } from 'react';

function AnimatedBackground() {
    useEffect(() => {
      const container = document.getElementById('animated-background-app');
      if (!container || container.childElementCount > 0) return;
  
      const elements = [
        { class: 'book-anim', count: 4 },
        { class: 'laptop-anim', count: 4 },
        { class: 'office-anim', count: 2 },
        { class: 'college-anim', count: 2 },
      ];
  
      elements.forEach(({ class: className, count }) => {
        for (let i = 0; i < count; i++) {
          const element = document.createElement('div');
          element.className = `animation-element ${className}`;
          element.style.left = `${Math.random() * 100}vw`;
          element.style.animationDelay = `${Math.random() * 40}s`;
          const duration = 25 + Math.random() * 15;
          element.style.animationDuration = `${duration}s`;
          container.appendChild(element);
        }
      });
    }, []);
  
    return <div id="animated-background-app" className="animated-background" />;
}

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
                <AnimatedBackground />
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
