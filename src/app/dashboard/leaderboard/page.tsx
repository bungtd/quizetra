'use client';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { tiers } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Crown } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useMemo } from 'react';

const RankIndicator = ({ rank }: { rank: number }) => {
    if (rank === 1) return <Crown className="size-5 text-yellow-500" />;
    if (rank === 2) return <Crown className="size-5 text-slate-400" />;
    if (rank === 3) return <Crown className="size-5 text-yellow-700" />;
    return <span className="text-sm font-medium text-muted-foreground">{rank}</span>;
}

const LeaderboardTable = ({ isLoading, leaderboard }: { isLoading: boolean, leaderboard: any[] }) => (
    <Card>
        <CardContent className="pt-6">
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[80px] text-center">Rank</TableHead>
                        <TableHead>Player</TableHead>
                        <TableHead className="hidden md:table-cell">Tier</TableHead>
                        <TableHead className="text-right">GloryMark</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                           Array.from({ length: 7 }).map((_, i) => (
                             <TableRow key={i}>
                               <TableCell className="text-center"><Skeleton className="h-5 w-5 mx-auto" /></TableCell>
                               <TableCell>
                                 <div className="flex items-center gap-3">
                                   <Skeleton className="size-10 rounded-full" />
                                   <Skeleton className="h-5 w-24" />
                                 </div>
                               </TableCell>
                               <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-20" /></TableCell>
                               <TableCell className="text-right"><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                             </TableRow>
                           ))
                        ) : leaderboard.length > 0 ? (
                            leaderboard.map((entry, index) => (
                                <TableRow key={entry.id}>
                                    <TableCell>
                                        <div className="flex h-full w-full items-center justify-center font-bold">
                                            <RankIndicator rank={index + 1} />
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar>
                                                <AvatarImage src={entry.photoURL || undefined} alt={entry.username} />
                                                <AvatarFallback>{entry.username?.charAt(0).toUpperCase()}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-medium">{entry.username}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{entry.tier}</TableCell>
                                    <TableCell className="text-right font-semibold">{entry.gloryMarkBalance.toLocaleString()}</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center text-muted-foreground">
                                No players on the leaderboard yet.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </CardContent>
    </Card>
)

export default function LeaderboardPage() {
  const firestore = useFirestore();

  const leaderboardQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'users'),
      orderBy('gloryMarkBalance', 'desc'),
      limit(50)
    );
  }, [firestore]);

  const { data: users, isLoading } = useCollection(leaderboardQuery);

  const leaderboardData = useMemo(() => {
    if (!users) return [];
    return users.map(user => {
      const tier = tiers.slice().reverse().find(t => user.gloryMarkBalance >= t.minGlory)?.name || 'Rookie';
      return { ...user, tier };
    });
  }, [users]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
        <p className="text-muted-foreground">
          See who's at the top of the game.
        </p>
      </div>

      <Tabs defaultValue="seasonal" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
          <TabsTrigger value="seasonal">Seasonal</TabsTrigger>
          <TabsTrigger value="weekly" disabled>Weekly</TabsTrigger>
          <TabsTrigger value="daily" disabled>Daily</TabsTrigger>
        </TabsList>

        <TabsContent value="seasonal">
            <LeaderboardTable isLoading={isLoading} leaderboard={leaderboardData} />
        </TabsContent>
        <TabsContent value="weekly">
             <LeaderboardTable isLoading={isLoading} leaderboard={leaderboardData} />
        </TabsContent>
        <TabsContent value="daily">
             <LeaderboardTable isLoading={isLoading} leaderboard={leaderboardData} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
