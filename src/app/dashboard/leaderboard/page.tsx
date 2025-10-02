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
import { leaderboard } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Crown } from 'lucide-react';

const RankIndicator = ({ rank }: { rank: number }) => {
    if (rank === 1) return <Crown className="size-5 text-yellow-500" />;
    if (rank === 2) return <Crown className="size-5 text-slate-400" />;
    if (rank === 3) return <Crown className="size-5 text-yellow-700" />;
    return <span className="text-sm font-medium text-muted-foreground">{rank}</span>;
}

const LeaderboardTable = () => (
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
                        {leaderboard.map((entry) => (
                        <TableRow key={entry.rank}>
                            <TableCell>
                                <div className="flex h-full w-full items-center justify-center font-bold">
                                    <RankIndicator rank={entry.rank} />
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={entry.user.avatar.imageUrl} alt={entry.user.name} />
                                        <AvatarFallback>{entry.user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="font-medium">{entry.user.name}</span>
                                </div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">{entry.tier}</TableCell>
                            <TableCell className="text-right font-semibold">{entry.gloryMark.toLocaleString()}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </CardContent>
    </Card>
)

export default function LeaderboardPage() {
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
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="daily">Daily</TabsTrigger>
        </TabsList>

        <TabsContent value="seasonal">
            <LeaderboardTable />
        </TabsContent>
        <TabsContent value="weekly">
            <LeaderboardTable />
        </TabsContent>
        <TabsContent value="daily">
            <LeaderboardTable />
        </TabsContent>
      </Tabs>
    </div>
  );
}
