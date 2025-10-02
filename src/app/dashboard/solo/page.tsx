import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock, Coins, Star, Repeat } from "lucide-react";

const rules = [
    { icon: Clock, text: "10 questions per session, 30 seconds per question." },
    { icon: CheckCircle2, text: "Instant feedback on your answers." },
    { icon: Coins, text: "Correct answers reward 0.1 to 1.0 ZetraCoin." },
    { icon: Star, text: "6 correct answers in a row give a bonus of 1.1 to 2.0 ZetraCoin." },
    { icon: Repeat, text: "You can play up to 10 sessions per day." },
]

export default function SoloQuizPage() {
  return (
    <div className="flex w-full items-center justify-center py-10">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="size-10" />
            </div>
          <CardTitle className="text-3xl">Quiz Solo</CardTitle>
          <CardDescription>
            A relaxed mode to test your knowledge and earn ZetraCoin daily.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <h3 className="mb-4 text-lg font-semibold">How to Play</h3>
                <ul className="space-y-3">
                    {rules.map((rule, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <rule.icon className="mt-1 size-5 shrink-0 text-primary" />
                            <span>{rule.text}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex flex-col gap-4 rounded-lg border bg-secondary/50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="font-semibold">Daily Sessions Played</p>
                    <p className="text-sm text-muted-foreground">You have 8 sessions left today.</p>
                </div>
                <p className="text-3xl font-bold text-primary">2 / 10</p>
            </div>
            <Button size="lg" className="w-full py-6 text-lg">
                Start Quiz
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
