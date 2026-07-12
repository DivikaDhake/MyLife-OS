import { Calendar as CalendarIcon, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Calendar() {
  const currentDays = Array.from({ length: 31 }, (_, i) => i + 1);

  const events = [
    { day: 11, title: "Drizzle Migration Sync", type: "Work" },
    { day: 15, title: "AWS Solutions Architect Exam", type: "Study" },
    { day: 20, title: "Quarterly portfolio rebalance", type: "Financial" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Omni Calendar
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Maintain high-level timeline blocks and sync task allocations with active calendars.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Log Event
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-base font-bold">July 2026</CardTitle>
              <CardDescription>Grid scheduler view</CardDescription>
            </div>
            <div className="flex space-x-1">
              <Button size="icon" variant="outline" className="h-8 w-8"><ChevronLeft className="h-4 w-4" /></Button>
              <Button size="icon" variant="outline" className="h-8 w-8"><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Simple Grid Calendar representation */}
            <div className="grid grid-cols-7 gap-1 text-center font-sans text-xs">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <div key={d} className="font-semibold text-zinc-400 py-2 border-b border-zinc-100 dark:border-zinc-900">
                  {d}
                </div>
              ))}
              {/* Offset for beginning of month */}
              <div className="py-6 border border-zinc-50/50 dark:border-zinc-900/10 text-transparent">30</div>
              {currentDays.map((day) => {
                const dayEvents = events.filter((ev) => ev.day === day);
                return (
                  <div
                    key={day}
                    className="py-4 border border-zinc-50 dark:border-zinc-900/50 flex flex-col items-center justify-between min-h-[70px] bg-white dark:bg-zinc-950/20 hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition-colors"
                  >
                    <span className={`font-mono text-xs ${day === 11 ? "font-bold text-white bg-zinc-900 dark:bg-white dark:text-zinc-950 rounded-full h-5 w-5 flex items-center justify-center" : "text-zinc-500"}`}>{day}</span>
                    <div className="w-full px-1 mt-1 space-y-1">
                      {dayEvents.map((ev, i) => (
                        <div
                          key={i}
                          className="text-[9px] truncate px-1 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-medium"
                          title={ev.title}
                        >
                          {ev.title}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Next 7 days schedule.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 border-l-4 border-zinc-900 dark:border-white bg-zinc-50 dark:bg-zinc-900/30 rounded-r-lg space-y-1">
                <Badge variant="secondary">Today</Badge>
                <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">Drizzle Migration Sync</h4>
                <p className="text-xs text-zinc-400 font-mono">14:00 PM - 15:30 PM</p>
              </div>
              <div className="p-3 border-l-4 border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/10 rounded-r-lg space-y-1">
                <Badge variant="info">July 15</Badge>
                <h4 className="text-sm font-semibold text-zinc-850 dark:text-zinc-100">AWS Exam block</h4>
                <p className="text-xs text-zinc-400 font-mono">09:00 AM - 12:00 PM</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
