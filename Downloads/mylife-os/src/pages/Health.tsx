import { Activity, Flame, Plus, Heart, Award } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Progress } from "../components/ui/Progress";

export default function Health() {
  const biometrics = [
    { label: "Resting Heart Rate", value: "58 bpm", status: "Optimal", color: "text-emerald-500" },
    { label: "Sleep Duration (Avg)", value: "7.8 hrs", status: "Target Range", color: "text-blue-500" },
    { label: "Hydration Status", value: "2.4 L", status: "75% of Target", color: "text-indigo-500" },
    { label: "Skeletal Muscle mass", value: "34.2 kg", status: "Consistent", color: "text-purple-500" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Health & Biometrics
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Log, graph, and monitor your physical fitness, sleep variables, and nutrition ratios.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Log Biometric
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {biometrics.map((bio, idx) => (
          <Card key={idx}>
            <CardHeader className="pb-2">
              <span className="text-xs font-mono font-bold text-zinc-400 uppercase">{bio.label}</span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{bio.value}</div>
              <p className="text-xs text-zinc-500 mt-1 flex items-center">
                <span className="h-2 w-2 rounded-full bg-emerald-500 mr-1.5 inline-block" />
                {bio.status}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Workout splits & Progression</CardTitle>
            <CardDescription>Hypertrophy and endurance tracking blocks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 flex justify-between items-center">
              <div>
                <h4 className="text-sm font-semibold">Legs & Posterior Chain</h4>
                <p className="text-xs text-zinc-400">Next workout scheduled for tomorrow</p>
              </div>
              <Badge variant="info">Scheduled</Badge>
            </div>
            <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 flex justify-between items-center">
              <div>
                <h4 className="text-sm font-semibold">Push: Chest, Delts & Triceps</h4>
                <p className="text-xs text-zinc-400">Completed 4 sets Bench Press, 3 sets Overhead Press</p>
              </div>
              <Badge variant="success">Completed</Badge>
            </div>
            <Button size="sm" variant="outline" className="w-full">
              Launch Active Routine timer
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sleep & Recover Performance</CardTitle>
            <CardDescription>Metrics tracked via wearable integration models.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span>Deep Sleep Ratio (Avg)</span>
                <span>24%</span>
              </div>
              <Progress value={80} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span>REM Sleep Phase</span>
                <span>21%</span>
              </div>
              <Progress value={70} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span>Subjective Recover Score</span>
                <span>86% (Highly optimal)</span>
              </div>
              <Progress value={86} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
