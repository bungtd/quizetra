import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Swords, Users, Gem, Coins, ShieldOff } from "lucide-react";

const rules = [
    { icon: Users, text: "Compete against 4 other players of similar rank." },
    { icon: Swords, text: "Answer questions non-stop for 10 minutes." },
    { icon: ShieldOff, text: "Wrong answers reduce your HP. A 5-correct-answer streak attacks others." },
    { icon: Gem, text: "Win to earn GloryMark and climb the Tiers." },
    { icon: Coins, text: "Top 3 players win bonus ZetraCoin." },
]

export default function RankedBattlePage() {
  return (
    <div className="flex w-full items-center justify-center py-10">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Swords className="size-10" />
            </div>
          <CardTitle className="text-3xl">Battle Ranked</CardTitle>
          <CardDescription>
            The ultimate test of skill. Compete to become a Quizetra Legend.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <h3 className="mb-4 text-lg font-semibold">Match Rules</h3>
                <ul className="space-y-3">
                    {rules.map((rule, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <rule.icon className="mt-1 size-5 shrink-0 text-primary" />
                            <span>{rule.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-lg border bg-secondary/50 p-4 text-center">
                <p className="font-semibold text-muted-foreground">Entry Fee:</p>
                <p className="text-xl font-bold text-primary">1.5 ZetraCoin</p>
            </div>
            <Button size="lg" className="w-full py-6 text-lg">
                Find Match
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
