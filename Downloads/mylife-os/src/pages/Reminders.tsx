import { BellRing, Plus, Calendar, Check } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Reminders() {
  const reminders = [
    { text: "Log evening balance ledgers", due: "Today, 10:00 PM", frequency: "Daily recurring", type: "Financial" },
    { text: "Refill hydration logs (2L target)", due: "Today, 6:00 PM", frequency: "Daily recurring", type: "Health" },
    { text: "Submit quarterly tax statements", due: "July 15, 11:59 PM", frequency: "One-shot", type: "Admin" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Smart Reminders
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Configure push notifications, local triggers, or recurring time reminders.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Add Reminder
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reminders.map((rem, idx) => (
          <Card key={idx} className="group hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
            <CardHeader className="pb-3 flex flex-row items-start justify-between space-y-0">
              <Badge variant="secondary">{rem.type}</Badge>
              <BellRing className="h-4 w-4 text-zinc-400 group-hover:text-amber-500 transition-colors" />
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{rem.text}</h4>
              <div className="space-y-1 font-mono text-[11px] text-zinc-500">
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" /> Due: {rem.due}
                </div>
                <div>Frequency: {rem.frequency}</div>
              </div>
              <Button size="sm" variant="outline" className="w-full">
                <Check className="mr-1 h-3.5 w-3.5 text-emerald-600" /> Acknowledge Alert
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
