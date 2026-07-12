import { Flame, Plus, Check, Award } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function HabitTracker() {
  const habits = [
    { name: "Write 1,000 words draft code", category: "Productivity", streak: 12, completed: true, history: [1, 1, 1, 1, 0, 1, 1] },
    { name: "30-Min Cardio session", category: "Health", streak: 8, completed: true, history: [1, 1, 1, 0, 1, 1, 1] },
    { name: "Read 10 pages books", category: "Learning", streak: 26, completed: false, history: [1, 1, 1, 1, 1, 1, 0] },
    { name: "Log daily budget ledgers", category: "Financial", streak: 5, completed: false, history: [0, 0, 1, 1, 1, 1, 1] },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Habit Tracker
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Form tiny habits that compound over time with daily consistency check-ins.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Add Habit
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Active Habits</CardTitle>
            <CardDescription>Daily check-ins for active habits.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {habits.map((habit, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{habit.name}</h4>
                    <Badge variant="secondary" className="text-[10px]">{habit.category}</Badge>
                  </div>
                  <div className="flex items-center text-xs text-amber-500 font-medium">
                    <Flame className="h-3.5 w-3.5 mr-1 fill-current" /> {habit.streak} Day Streak
                  </div>
                </div>

                {/* Week history view */}
                <div className="flex items-center space-x-3">
                  <div className="flex space-x-1">
                    {habit.history.map((h, i) => (
                      <div
                        key={i}
                        className={`h-6 w-6 rounded flex items-center justify-center text-[10px] font-mono font-bold ${
                          h === 1
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400"
                            : "bg-zinc-100 text-zinc-400 dark:bg-zinc-900 dark:text-zinc-600"
                        }`}
                        title={h === 1 ? "Completed" : "Missed"}
                      >
                        {h === 1 ? "✓" : "•"}
                      </div>
                    ))}
                  </div>

                  {habit.completed ? (
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40 text-emerald-600 dark:text-emerald-400 cursor-default">
                      <Check className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button size="sm" className="h-8">Check In</Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Streak Achievements</CardTitle>
              <CardDescription>Earn badges for system consistency.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3 p-3 rounded-lg border border-zinc-100 dark:border-zinc-900">
                <div className="bg-amber-100 dark:bg-amber-950/40 p-2 rounded-lg text-amber-600">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">Reading Master</h5>
                  <p className="text-xs text-zinc-400">25+ Day streak achieved on Reading Ledger</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg border border-zinc-100 dark:border-zinc-900 opacity-60">
                <div className="bg-zinc-100 dark:bg-zinc-900 p-2 rounded-lg text-zinc-400">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">Financial discipline</h5>
                  <p className="text-xs text-zinc-400">Log ledger for 30 consecutive days</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
