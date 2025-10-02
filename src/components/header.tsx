'use client';

import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Icons } from './icons';
import { SidebarTrigger } from './ui/sidebar';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useUserProfile } from '@/hooks/use-user-profile';
import { Skeleton } from './ui/skeleton';

export function Header() {
  const { user } = useUser();
  const { userProfile, isLoading: isProfileLoading } = useUserProfile();
  const auth = useAuth();
  const userName = user?.displayName || user?.email?.split('@')[0] || 'Guest';
  const userInitial = userName.charAt(0).toUpperCase();

  const handleLogout = () => {
    if (auth) {
      signOut(auth);
    }
  };

  const tier = "Rookie"

  return (
    <header className="fixed top-0 z-30 flex h-16 w-full shrink-0 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1" />
      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-sm sm:flex">
          <Icons.zetraCoin className="size-5 text-yellow-500" />
          {isProfileLoading ? (
            <Skeleton className="h-5 w-16" />
          ) : (
            <span className="font-semibold">
              {(userProfile?.zetraCoinBalance || 0).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          )}
        </div>
        <div className="hidden items-center gap-2 rounded-md border bg-card px-3 py-1.5 text-sm sm:flex">
          <Icons.gloryMark className="size-5 text-purple-500" />
          {isProfileLoading ? (
             <Skeleton className="h-5 w-12" />
          ) : (
            <span className="font-semibold">
              {(userProfile?.gloryMarkBalance || 0).toLocaleString()}
            </span>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative size-10 rounded-full">
              <Avatar className="size-10">
                {user?.photoURL && <AvatarImage src={user.photoURL} alt={userName} />}
                <AvatarFallback>{userInitial}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>
              <p>{userName}</p>
              <p className="text-xs font-normal text-muted-foreground">
                {tier}
              </p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard/profile">
                <Icons.profile />
                <span>Profile</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/dashboard/history">
                <Icons.wallet />
                <span>Wallet</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <Icons.logout />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
