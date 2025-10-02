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
import { matchHistory, transactionHistory } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function HistoryPage() {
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
                    {matchHistory.map((match) => (
                      <TableRow key={match.id}>
                        <TableCell className="font-medium">
                          <Badge variant={
                            match.mode === 'Battle Ranked' ? 'destructive' :
                            match.mode === 'Tournament' ? 'default' : 'secondary'
                          }>{match.mode}</Badge>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{match.date}</TableCell>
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
                    ))}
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
                    {transactionHistory.map((tx) => (
                      <TableRow key={tx.id}>
                        <TableCell>{tx.date}</TableCell>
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
                    ))}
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
