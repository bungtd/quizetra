'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icons } from './icons';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import { Shield } from 'lucide-react';

const baseNavItems = [
  {
    label: 'Home',
    href: '/dashboard',
    icon: Icons.dashboard,
  },
  {
    label: 'Ranked',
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
    label: 'Profile',
    href: '/dashboard/profile',
    icon: Icons.profile,
  },
];

const adminNavItem = {
  label: 'Admin',
  href: '/dashboard/admin',
  icon: Shield,
};

export function BottomNav() {
  const pathname = usePathname();
  const { isAdmin } = useUser();

  const navItems = isAdmin ? [...baseNavItems.slice(0, 4), adminNavItem, ...baseNavItems.slice(4)] : baseNavItems;
  const gridColsClass = isAdmin ? 'grid-cols-6' : 'grid-cols-5';

  return (
    <nav className="fixed bottom-0 z-50 w-full border-t bg-sidebar shadow-[0_-5px_15px_-5px_hsl(var(--primary)_/_0.2)] md:hidden">
      <div className={cn('grid h-16', gridColsClass)}>
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center gap-1 text-xs font-medium',
              pathname === item.href
                ? 'text-primary'
                : 'text-muted-foreground hover:text-primary'
            )}
          >
            <item.icon className="size-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
