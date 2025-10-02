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
import { gameModes, mockUser } from '@/lib/data';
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

function StatCard({
  icon: Icon,
  title,
  value,
  description,
}: {
  icon: React.ElementType;
  title: string;
  value: string;
  description: string;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {mockUser.name}!
        </h1>
        <p className="text-muted-foreground">
          Ready to test your knowledge and win big?
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={Icons.zetraCoin}
          title="ZetraCoin Balance"
          value={mockUser.zetraCoin.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
          description="≈ $7.85 USD"
        />
        <StatCard
          icon={Icons.gloryMark}
          title="GloryMark (MMR)"
          value={mockUser.gloryMark.toLocaleString()}
          description="Your current skill rating"
        />
        <StatCard
          icon={Icons.leaderboard}
          title="Tier Rank"
          value={mockUser.tier}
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
            <ul className="space-y-4">
              <li className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Win 1 Ranked Battle</p>
                  <p className="text-sm text-muted-foreground">
                    Reward: 25 ZetraCoin
                  </p>
                </div>
                <Button variant="outline" size="sm">
                  Claim
                </Button>
              </li>
              <li className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Complete 3 Solo Quizzes</p>
                  <p className="text-sm text-muted-foreground">
                    Reward: 10 ZetraCoin
                  </p>
                </div>
                <Badge variant="secondary">Completed</Badge>
              </li>
              <li className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    Answer 5 Math questions correctly
                  </p>
                  <p className="text-sm text-muted-foreground">Progress: 2/5</p>
                </div>
                <p className="text-sm font-semibold">15 ZC</p>
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tournaments</CardTitle>
            <CardDescription>Join the next big event.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tournament</TableHead>
                  <TableHead>Starts In</TableHead>
                  <TableHead className="text-right">Prize Pool</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Weekly Wonders</TableCell>
                  <TableCell>2h 15m</TableCell>
                  <TableCell className="text-right">150,000 ZC</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">
                    Pop Culture Clash
                  </TableCell>
                  <TableCell>1d 4h</TableCell>
                  <TableCell className="text-right">50,000 ZC</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">
                    History Buffs Battle
                  </TableCell>
                  <TableCell>3d 8h</TableCell>
                  <TableCell className="text-right">75,000 ZC</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
