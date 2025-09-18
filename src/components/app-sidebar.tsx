'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  User,
  Route,
  Trophy,
  FileText,
  BrainCircuit,
  LogOut,
  Map,
} from 'lucide-react';
import { Logo } from './logo';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/profile', icon: User, label: 'Profile' },
  { href: '/career-path', icon: Route, label: 'Career Path' },
  { href: '/roadmaps', icon: Map, label: 'Roadmap Explorer' },
  { href: '/quiz', icon: Trophy, label: 'Skills Quiz' },
  { href: '/documents', icon: FileText, label: 'Documents' },
  { href: '/chat', icon: BrainCircuit, label: 'AI Chat Mentor' },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="flex flex-col gap-4">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-muted">
            <Avatar>
                <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="User" data-ai-hint="person face"/>
                <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm">
                <span className="font-semibold">User Name</span>
                <span className="text-muted-foreground">user@example.com</span>
            </div>
        </div>
        <Button variant="ghost" className="justify-start gap-2">
            <LogOut />
            <span>Logout</span>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
