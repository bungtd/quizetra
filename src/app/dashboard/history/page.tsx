'use client';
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
import { cn } from '@/lib/utils';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

export default function HistoryPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const rankedHistoryQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'rankedBattleHistory'),
      orderBy('battleDate', 'desc'),
      limit(20)
    );
  }, [firestore, user]);
  const { data: rankedHistory, isLoading: rankedLoading } = useCollection(rankedHistoryQuery);

  const soloHistoryQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'quizSoloHistory'),
      orderBy('completionDate', 'desc'),
      limit(20)
    );
  }, [firestore, user]);
  const { data: soloHistory, isLoading: soloLoading } = useCollection(soloHistoryQuery);

  const transactionsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'zetraCoinTransactions'),
      orderBy('transactionDate', 'desc'),
      limit(50)
    );
  }, [firestore, user]);
  const { data: transactionHistory, isLoading: transactionsLoading } = useCollection(transactionsQuery);

  const matchHistory = [
    ...(rankedHistory || []).map(m => ({ ...m, mode: 'Battle Ranked', date: m.battleDate, result: `${m.rank || 'N/A'}/5`})),
    ...(soloHistory || []).map(m => ({ ...m, mode: 'Quiz Solo', date: m.completionDate, result: `${m.score || 0}/10 Correct`, gloryMarkChange: 0, zetraCoinChange: m.zetraCoinReward }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const isLoading = rankedLoading || soloLoading;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">History</h1>
        <p className="text-muted-foreground">
          Review your past matches and ZetraCoin transactions.
        </p>
      </div>

      <Tabs defaultValue="matches" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="matches">Match History</TabsTrigger>
          <TabsTrigger value="transactions">ZetraCoin History</TabsTrigger>
        </TabsList>

        <TabsContent value="matches">
          <Card>
            <CardHeader>
              <CardTitle>Match History</CardTitle>
              <CardDescription>
                Your performance in past games.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Mode</TableHead>
                      <TableHead className="hidden md:table-cell">Date</TableHead>
                      <TableHead>Result</TableHead>
                      <TableHead className="text-right">ZetraCoin</TableHead>
                      <TableHead className="text-right">GloryMark</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <TableRow key={i}>
                          <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                          <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-32" /></TableCell>
                          <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                          <TableCell className="text-right"><Skeleton className="h-5 w-10 ml-auto" /></TableCell>
                          <TableCell className="text-right"><Skeleton className="h-5 w-10 ml-auto" /></TableCell>
                        </TableRow>
                      ))
                    ) : matchHistory.length > 0 ? (
                      matchHistory.map((match) => (
                      <TableRow key={match.id}>
                        <TableCell className="font-medium">
                          <Badge variant={
                            match.mode === 'Battle Ranked' ? 'destructive' :
                            match.mode === 'Tournament' ? 'default' : 'secondary'
                          }>{match.mode}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{new Date(match.date).toLocaleDateString()}</TableCell>
                        <TableCell>{match.result}</TableCell>
                        <TableCell
                          className={cn(
                            'text-right font-semibold',
                            match.zetraCoinChange > 0 ? 'text-green-600' : '',
                            match.zetraCoinChange < 0 ? 'text-red-600' : ''
                          )}
                        >
                          {match.zetraCoinChange > 0 ? '+' : ''}
                          {match.zetraCoinChange.toLocaleString()}
                        </TableCell>
                        <TableCell
                          className={cn(
                            'text-right font-semibold',
                            match.gloryMarkChange > 0 ? 'text-green-600' : '',
                            match.gloryMarkChange < 0 ? 'text-red-600' : ''
                          )}
                        >
                          {match.gloryMarkChange > 0 ? '+' : ''}
                          {match.gloryMarkChange}
                        </TableCell>
                      </TableRow>
                    ))) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground">
                          No match history found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>ZetraCoin History</CardTitle>
              <CardDescription>
                A log of all your ZetraCoin transactions.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactionsLoading ? (
                       Array.from({ length: 5 }).map((_, i) => (
                        <TableRow key={i}>
                          <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                          <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                          <TableCell className="text-right"><Skeleton className="h-5 w-20 ml-auto" /></TableCell>
                        </TableRow>
                       ))
                    ) : transactionHistory && transactionHistory.length > 0 ? (
                      transactionHistory.map((tx) => (
                      <TableRow key={tx.id}>
                        <TableCell>{new Date(tx.transactionDate).toLocaleDateString()}</TableCell>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {tx.amount > 0 ? <ArrowUpRight className="size-4 text-green-500"/> : <ArrowDownLeft className="size-4 text-red-500" />}
                            {tx.description}
                          </div>
                        </TableCell>
                        <TableCell
                          className={cn(
                            'text-right font-semibold',
                            tx.amount > 0 ? 'text-green-600' : 'text-red-600'
                          )}
                        >
                          {tx.amount > 0 ? '+' : ''}
                          {tx.amount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                        </TableCell>
                      </TableRow>
                    ))) : (
                       <TableRow>
                        <TableCell colSpan={3} className="text-center text-muted-foreground">
                          No transactions found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
