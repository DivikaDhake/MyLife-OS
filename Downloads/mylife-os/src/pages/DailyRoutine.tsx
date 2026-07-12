import { Clock, Plus, Play, CheckCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function DailyRoutine() {
  const blocks = [
    { time: "06:30 AM - 07:30 AM", name: "Morning Wakeup & Hydration", type: "Health", completed: true },
    { time: "07:30 AM - 08:30 AM", name: "Technical Skill Upskilling (Drizzle & TS)", type: "Study", completed: true },
    { time: "09:00 AM - 12:00 PM", name: "Deep Work Session: Core Product Code", type: "Work", completed: false },
    { time: "12:00 PM - 01:00 PM", name: "Mindful Lunch & Breath Loop walk", type: "Health", completed: false },
    { time: "01:30 PM - 04:30 PM", name: "Secondary Work Task & Creator Drafting", type: "Work", completed: false },
    { time: "05:00 PM - 06:30 PM", name: "Physical Training (Hypertrophy / Runs)", type: "Health", completed: false },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Daily Routine
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Design, schedule, and block your recurring time commitments to prevent decision fatigue.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Configure Templates
          </Button>
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Add Block
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Active Routine Timeline</CardTitle>
            <CardDescription>Today's blocked scheduled routines.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {blocks.map((block, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  block.completed
                    ? "bg-zinc-50/50 dark:bg-zinc-900/10 border-zinc-100 dark:border-zinc-900/50 opacity-70"
                    : "bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`mt-1 rounded-full p-2 ${block.completed ? "bg-zinc-100 text-zinc-400 dark:bg-zinc-800" : "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"}`}>
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-semibold font-sans ${block.completed ? "line-through text-zinc-400" : "text-zinc-800 dark:text-zinc-100"}`}>
                      {block.name}
                    </h4>
                    <p className="text-xs text-zinc-400 font-mono mt-1">{block.time}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={block.type === "Health" ? "success" : block.type === "Study" ? "info" : "default"}>
                    {block.type}
                  </Badge>
                  {block.completed ? (
                    <Badge variant="success">Completed</Badge>
                  ) : (
                    <Button size="sm" variant="outline" className="h-7 px-2">
                      <Play className="mr-1 h-3 w-3" /> Start
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Consistency Rate</CardTitle>
              <CardDescription>Average timeline execution scores.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-500">Execution Score</span>
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">84%</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                <div className="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full" style={{ width: "84%" }} />
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Consistency is up 4% this week. Your morning routines have the highest compliance rate.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Routine Actions</CardTitle>
              <CardDescription>Reset or shift routine sequences.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                Sync with Calendar
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                Postpone Remaining (+30m)
              </Button>
              <Button variant="ghost" size="sm" className="w-full text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20">
                Reset Today's Checkbox
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
