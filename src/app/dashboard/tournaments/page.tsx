import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Trophy } from "lucide-react";

const tournaments = [
    { id: 1, name: "Weekly Wonders", prize: "150,000 ZC", startsIn: "2h 15m", status: "Live", participants: 128 },
    { id: 2, name: "Pop Culture Clash", prize: "50,000 ZC", startsIn: "1d 4h", status: "Upcoming", participants: 45 },
    { id: 3, name: "History Buffs Battle", prize: "75,000 ZC", startsIn: "3d 8h", status: "Upcoming", participants: 22 },
    { id: 4, name: "Science Sprint", prize: "25,000 ZC", startsIn: "Finished", status: "Finished", participants: 64 },
];

export default function TournamentsPage() {
  return (
    <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Tournaments</h1>
                <p className="text-muted-foreground">
                Compete for massive prize pools and prove your expertise.
                </p>
            </div>
            <Button>
                <PlusCircle className="mr-2" />
                Create Tournament
            </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {tournaments.map((t) => (
                <Card key={t.id} className="flex flex-col">
                    <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                            <CardTitle className="leading-tight">{t.name}</CardTitle>
                            <Badge variant={t.status === 'Live' ? 'destructive' : t.status === 'Finished' ? 'outline' : 'default'} className="shrink-0">{t.status}</Badge>
                        </div>
                        <CardDescription>Starts in: {t.startsIn}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-center gap-2 rounded-lg border bg-secondary/50 p-4 text-center">
                            <Trophy className="size-8 text-yellow-500" />
                            <div>
                                <p className="text-sm font-semibold text-muted-foreground">Prize Pool</p>
                                <p className="text-3xl font-bold text-primary">{t.prize}</p>
                            </div>
                        </div>
                         <div className="text-center text-sm text-muted-foreground">{t.participants} players registered</div>
                    </CardContent>
                    <CardFooter className="mt-auto">
                        <Button className="w-full" disabled={t.status === 'Finished'}>
                            {t.status === 'Live' ? 'View Live' : 'View Details'}
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    </div>
  );
}
