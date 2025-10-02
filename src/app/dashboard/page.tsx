'use client';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { gameModes, tiers } from '@/lib/data';
import { Icons } from '@/components/icons';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { useUserProfile } from '@/hooks/use-user-profile';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useMemo } from 'react';

function StatCard({
  icon: Icon,
  title,
  value,
  description,
  isLoading,
}: {
  icon: React.ElementType;
  title: string;
  value: string;
  description: string;
  isLoading?: boolean;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <>
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="mt-1 h-4 w-1/2" />
          </>
        ) : (
          <>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{description}</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const { user } = useUser();
  const { userProfile, isLoading: isProfileLoading } = useUserProfile();
  const firestore = useFirestore();

  const userName = user?.displayName || user?.email?.split('@')[0] || '...';

  const userDailyMissionsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'userDailyMissions'),
      where('isCompleted', '==', false),
      limit(3)
    );
  }, [firestore, user]);
  const { data: dailyMissions, isLoading: missionsLoading } = useCollection(userDailyMissionsQuery);

  const tournamentsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'tournaments'),
      where('endDate', '>', new Date().toISOString()),
      orderBy('endDate', 'asc'),
      limit(3)
    );
  }, [firestore]);
  const { data: tournaments, isLoading: tournamentsLoading } = useCollection(tournamentsQuery);

  const tier = useMemo(() => {
    const currentGlory = userProfile?.gloryMarkBalance || 0;
    return tiers.slice().reverse().find(t => currentGlory >= t.minGlory)?.name || 'Rookie';
  }, [userProfile]);

  const getStartsIn = (startDate: string) => {
    const diff = new Date(startDate).getTime() - Date.now();
    if (diff <= 0) return 'Live';
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {isProfileLoading ? <Skeleton className="inline-block h-8 w-32" /> : userName}!
        </h1>
        <p className="text-muted-foreground">
          Ready to test your knowledge and win big?
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={Icons.zetraCoin}
          title="ZetraCoin Balance"
          isLoading={isProfileLoading}
          value={(userProfile?.zetraCoinBalance || 0).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
          description={`≈ $${((userProfile?.zetraCoinBalance || 0) * 0.001).toFixed(2)} USD`}
        />
        <StatCard
          icon={Icons.gloryMark}
          title="GloryMark (MMR)"
          isLoading={isProfileLoading}
          value={(userProfile?.gloryMarkBalance || 0).toLocaleString()}
          description="Your current skill rating"
        />
        <StatCard
          icon={Icons.leaderboard}
          title="Tier Rank"
          isLoading={isProfileLoading}
          value={tier}
          description="Current Season Rank"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gameModes.map((mode) => (
          <Card key={mode.id} className="flex flex-col">
            <div className="relative h-48 w-full">
              <Image
                src={mode.image.imageUrl}
                alt={mode.image.description}
                data-ai-hint={mode.image.imageHint}
                fill
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle>{mode.title}</CardTitle>
              <CardDescription>{mode.description}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Button asChild className="w-full">
                <Link href={mode.href}>Play Now</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Missions</CardTitle>
            <CardDescription>
              Complete tasks for extra ZetraCoin.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {missionsLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : dailyMissions && dailyMissions.length > 0 ? (
              <ul className="space-y-4">
                {dailyMissions.map(mission => (
                  <li key={mission.id} className="flex items-center justify-between">
                    <div>
                      {/* We need to fetch the mission description from the dailyMissions collection */}
                      <p className="font-medium">Mission: {mission.dailyMissionId.slice(0, 5)}...</p>
                      <p className="text-sm text-muted-foreground">
                        Reward: ... ZetraCoin
                      </p>
                    </div>
                     <Button variant="outline" size="sm">
                       Claim
                     </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">No active missions.</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tournaments</CardTitle>
            <CardDescription>Join the next big event.</CardDescription>
          </CardHeader>
          <CardContent>
             {tournamentsLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : tournaments && tournaments.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tournament</TableHead>
                    <TableHead>Starts In</TableHead>
                    <TableHead className="text-right">Prize Pool</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tournaments.map(t => (
                    <TableRow key={t.id}>
                      <TableCell className="font-medium">{t.name}</TableCell>
                      <TableCell>{getStartsIn(t.startDate)}</TableCell>
                      <TableCell className="text-right">{t.prizePool.toLocaleString()} ZC</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
                <p className="text-center text-muted-foreground">No upcoming tournaments.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
