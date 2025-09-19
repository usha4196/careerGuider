
'use client';

import { Logo } from '@/components/logo';
import React, { useEffect } from 'react';

function AnimatedAuthBackground() {
    useEffect(() => {
      const container = document.getElementById('animated-background-auth');
      if (!container || container.childElementCount > 0) return;
  
      const elements = [
        { class: 'book-anim', count: 5 },
        { class: 'laptop-anim', count: 5 },
        { class: 'office-anim', count: 3 },
        { class: 'college-anim', count: 3 },
      ];
  
      elements.forEach(({ class: className, count }) => {
        for (let i = 0; i < count; i++) {
          const element = document.createElement('div');
          element.className = `animation-element ${className}`;
          element.style.left = `${Math.random() * 100}vw`;
          element.style.animationDelay = `${Math.random() * 40}s`;
          const duration = 25 + Math.random() * 20;
          element.style.animationDuration = `${duration}s`;
          container.appendChild(element);
        }
      });
    }, []);
  
    return <div id="animated-background-auth" className="animated-background" />;
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-4 bg-background">
       <AnimatedAuthBackground />
       <div className="absolute top-8 z-10">
            <Logo />
        </div>
      <div className="w-full max-w-sm z-10">
        {children}
      </div>
    </div>
  );
}
