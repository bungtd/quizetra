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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from './ui/button';
import { useUser } from '@/firebase';
import { Shield } from 'lucide-react';
import { useUserProfile } from '@/hooks/use-user-profile';
import { tiers } from '@/lib/data';

const baseNavItems = [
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

const adminNavItem = {
    label: 'Admin',
    href: '/dashboard/admin',
    icon: Shield,
};

export function MainNav() {
  const pathname = usePathname();
  const { user } = useUser();
  const { userProfile } = useUserProfile();
  const { isAdmin } = useUser();
  const userName = user?.displayName || user?.email?.split('@')[0] || 'Guest';
  const userInitial = userName.charAt(0).toUpperCase();

  const tier = React.useMemo(() => {
    const currentGlory = userProfile?.gloryMarkBalance || 0;
    return tiers.slice().reverse().find(t => currentGlory >= t.minGlory)?.name || 'Rookie';
  }, [userProfile]);


  const navItems = isAdmin ? [...baseNavItems, adminNavItem] : baseNavItems;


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
                      <AvatarImage src={user?.photoURL || undefined} alt={userName} />
                      <AvatarFallback>{userInitial}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start">
                        <span className="font-semibold">{userName}</span>
                        <span className="text-xs text-muted-foreground">{isAdmin ? "Admin" : tier}</span>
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
