'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { mockUser } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from './ui/button';

const navItems = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: Icons.dashboard,
  },
  {
    label: 'Quiz Solo',
    href: '/dashboard/solo',
    icon: Icons.solo,
  },
  {
    label: 'Battle Ranked',
    href: '/dashboard/ranked',
    icon: Icons.ranked,
  },
  {
    label: 'Tournaments',
    href: '/dashboard/tournaments',
    icon: Icons.tournament,
  },
  {
    label: 'History',
    href: '/dashboard/history',
    icon: Icons.history,
  },
  {
    label: 'Leaderboard',
    href: '/dashboard/leaderboard',
    icon: Icons.leaderboard,
  },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <SidebarGroup>
        <div className="flex items-center gap-3 px-2 py-4">
          <Icons.logo className="size-8 text-primary" />
          <span className="text-xl font-bold tracking-tight text-foreground">
            Quizetra
          </span>
        </div>
        <SidebarGroupContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} className="w-full">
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
        </SidebarGroupContent>
      </SidebarGroup>

      <div className="mt-auto">
        <SidebarFooter>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupContent>
              <div className="p-2">
                <Button asChild className="w-full justify-start" variant="ghost">
                  <Link href="/dashboard/profile" className="flex items-center gap-2">
                    <Avatar className="size-8">
                      <AvatarImage src={mockUser.avatar.imageUrl} alt={mockUser.name} />
                      <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start">
                        <span className="font-semibold">{mockUser.name}</span>
                        <span className="text-xs text-muted-foreground">{mockUser.tier}</span>
                    </div>
                  </Link>
                </Button>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarFooter>
      </div>
    </div>
  );
}
