'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useUser } from '@/firebase';
import { mockUser, tiers } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const currentUserTier = tiers.find((t) => t.name === mockUser.tier);
  const nextTier = tiers.find(
    (t) => t.minGlory > (currentUserTier?.minGlory || 0)
  );
  const tierProgress =
    currentUserTier && nextTier
      ? ((mockUser.gloryMark - currentUserTier.minGlory) /
          (nextTier.minGlory - currentUserTier.minGlory)) *
        100
      : 100;

  const userName = user?.displayName || user?.email?.split('@')[0] || 'Guest';
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile & Wallet</h1>
        <p className="text-muted-foreground">
          View your stats and manage your ZetraCoin.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader className="items-center text-center">
              {isUserLoading ? (
                <Skeleton className="size-24 rounded-full" />
              ) : (
                <Avatar className="size-24 border-4 border-primary shadow-[0_0_15px_hsl(var(--primary))]">
                  <AvatarImage src={user?.photoURL || ''} alt={userName} />
                  <AvatarFallback className="text-3xl">
                    {userInitial}
                  </AvatarFallback>
                </Avatar>
              )}
              <CardTitle className="pt-4">
                {isUserLoading ? <Skeleton className="h-8 w-32" /> : userName}
              </CardTitle>
              <CardDescription>
                {isUserLoading ? (
                  <Skeleton className="h-4 w-24" />
                ) : (
                  `Joined ${
                    user?.metadata.creationTime
                      ? new Date(user.metadata.creationTime).toLocaleDateString(
                          'en-US',
                          { month: 'long', year: 'numeric' }
                        )
                      : 'recently'
                  }`
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Badge className="text-base font-bold shadow-[0_0_10px_hsl(var(--primary))]">
                {mockUser.tier}
              </Badge>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Tier Progress</CardTitle>
              <CardDescription>Your journey to Grandmaster.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between text-sm font-medium mb-2">
                <span>{currentUserTier?.name}</span>
                <span>{nextTier?.name || 'Max Tier'}</span>
              </div>
              <Progress value={tierProgress} />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>{mockUser.gloryMark.toLocaleString()} GM</span>
                <span>
                  {nextTier
                    ? `${nextTier.minGlory.toLocaleString()} to rank up`
                    : `Highest tier!`}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>ZetraCoin Wallet</CardTitle>
              <CardDescription>
                Withdraw your earnings. 1 ZC = $0.001 USD
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border bg-secondary/50 p-4">
                <p className="text-sm font-medium text-muted-foreground">
                  Available for Withdrawal
                </p>
                <p className="text-3xl font-bold text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]">
                  {mockUser.zetraCoin.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                  })}{' '}
                  ZC
                </p>
                <p className="text-sm text-muted-foreground">
                  ≈ $
                  {(mockUser.zetraCoin * 0.001).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                  })}{' '}
                  USD
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">
                  Amount to Withdraw (min. 5,000 ZC)
                </Label>
                <div className="flex gap-2">
                  <Input id="amount" placeholder="e.g., 5000" type="number" />
                  <Button>Withdraw</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
