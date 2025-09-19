
'use client';

import { AppSidebar } from '@/components/app-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { useEffect } from 'react';

function AnimatedBackground() {
  useEffect(() => {
    const container = document.querySelector('.content-animated-background');
    if (!container) return;
    if (container.children.length > 1) return; // Avoid re-creating elements

    const elements = ['book-anim', 'student-group-anim', 'laptop-anim'];
    
    for (let i = 0; i < 15; i++) {
      const element = document.createElement('div');
      const type = elements[Math.floor(Math.random() * elements.length)];
      
      element.className = `animation-element ${type}`;
      
      // Random positioning
      element.style.left = `${Math.random() * 100}%`;
      element.style.top = `${Math.random() * 100}%`;
      
      // Random animation delay
      element.style.animationDelay = `${Math.random() * 5}s`;
      
      container.appendChild(element);
    }
  }, []);

  return <div className="content-animated-background"></div>;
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
