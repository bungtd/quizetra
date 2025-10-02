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
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { tiers } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { useUserProfile } from '@/hooks/use-user-profile';
import React, { useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { collection } from 'firebase/firestore';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const { userProfile, isLoading: isProfileLoading } = useUserProfile();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [withdrawAmount, setWithdrawAmount] = React.useState('');

  const { currentUserTier, nextTier, tierProgress } = useMemo(() => {
    const currentGlory = userProfile?.gloryMarkBalance || 0;
    const currentUserTier = tiers.slice().reverse().find(t => currentGlory >= t.minGlory);
    const currentUserTierIndex = tiers.findIndex(t => t.name === currentUserTier?.name);
    const nextTier = currentUserTierIndex !== -1 && currentUserTierIndex < tiers.length - 1 ? tiers[currentUserTierIndex + 1] : null;

    const tierProgress =
      currentUserTier && nextTier
        ? ((currentGlory - currentUserTier.minGlory) /
            (nextTier.minGlory - currentUserTier.minGlory)) *
          100
        : 100;
    
    return { currentUserTier, nextTier, tierProgress };
  }, [userProfile]);

  const userName = user?.displayName || user?.email?.split('@')[0] || 'Guest';
  const userInitial = userName.charAt(0).toUpperCase();

  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    if (!user || !firestore || !userProfile) return;
    if (isNaN(amount) || amount < 5000) {
      toast({
        variant: 'destructive',
        title: 'Invalid Amount',
        description: 'Minimum withdrawal amount is 5,000 ZC.',
      });
      return;
    }
    if (amount > userProfile.zetraCoinBalance) {
       toast({
        variant: 'destructive',
        title: 'Insufficient Funds',
        description: 'You do not have enough ZetraCoin to withdraw that amount.',
      });
      return;
    }

    const transactionRef = collection(firestore, 'users', user.uid, 'zetraCoinTransactions');
    addDocumentNonBlocking(transactionRef, {
      userId: user.uid,
      amount: -amount,
      transactionType: 'withdrawal',
      transactionDate: new Date().toISOString(),
      description: `Withdrawal of ${amount} ZC`,
    });

    // In a real app, you would also update the user's zetraCoinBalance here.
    // For this prototype, we'll just show a success message.
    toast({
      title: 'Withdrawal Initiated',
      description: `Your withdrawal of ${amount.toLocaleString()} ZC is being processed.`,
    });
    setWithdrawAmount('');
  };

  const isLoading = isUserLoading || isProfileLoading;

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
              {isLoading ? (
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
                {isLoading ? <Skeleton className="h-8 w-32" /> : userName}
              </CardTitle>
              <CardDescription>
                {isLoading ? (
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
              {isLoading ? <Skeleton className="h-6 w-28 mx-auto" /> : (
                <Badge className="text-base font-bold shadow-[0_0_10px_hsl(var(--primary))]">
                  {currentUserTier?.name || 'Rookie'}
                </Badge>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Tier Progress</CardTitle>
              <CardDescription>Your journey to Grandmaster.</CardDescription>
            </CardHeader>
            <CardContent>
               {isLoading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                ) : (
                  <>
                    <div className="flex justify-between text-sm font-medium mb-2">
                      <span>{currentUserTier?.name}</span>
                      <span>{nextTier?.name || 'Max Tier'}</span>
                    </div>
                    <Progress value={tierProgress} />
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>{(userProfile?.gloryMarkBalance || 0).toLocaleString()} GM</span>
                      <span>
                        {nextTier
                          ? `${nextTier.minGlory.toLocaleString()} to rank up`
                          : `Highest tier!`}
                      </span>
                    </div>
                  </>
                )}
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
                 {isLoading ? <Skeleton className="h-9 w-40" /> : (
                    <p className="text-3xl font-bold text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]">
                    {(userProfile?.zetraCoinBalance || 0).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                    })}{' '}
                    ZC
                    </p>
                 )}
                 {isLoading ? <Skeleton className="h-5 w-24 mt-1" /> : (
                    <p className="text-sm text-muted-foreground">
                    ≈ $
                    {((userProfile?.zetraCoinBalance || 0) * 0.001).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                    })}{' '}
                    USD
                    </p>
                 )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">
                  Amount to Withdraw (min. 5,000 ZC)
                </Label>
                <div className="flex gap-2">
                  <Input 
                    id="amount" 
                    placeholder="e.g., 5000" 
                    type="number"
                    value={withdrawAmount}
                    onChange={(e) => setWithdrawAmount(e.target.value)}
                    disabled={isLoading}
                  />
                  <Button onClick={handleWithdraw} disabled={isLoading || !withdrawAmount}>Withdraw</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
