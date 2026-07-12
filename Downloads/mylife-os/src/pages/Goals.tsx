import { Target, Plus, Flag, ArrowUpRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Progress } from "../components/ui/Progress";

export default function Goals() {
  const activeGoals = [
    {
      title: "Launch SaaS Web Application MVP",
      timeline: "Q3 2026 Target",
      progress: 75,
      milestones: ["Build foundation package (Done)", "Establish OAuth auth layers", "Connect durable schema (90%)", "Setup staging deployment"],
      category: "Career & Tech",
    },
    {
      title: "Increase Overall Liquid Assets by 20%",
      timeline: "EOY Target",
      progress: 42,
      milestones: ["Increase side income ledger index", "Re-route 15% budget margin into indexes", "Optimize recurring subscriptions"],
      category: "Financial",
    },
    {
      title: "Complete Marathon training sequence",
      timeline: "Q4 2026 Target",
      progress: 33,
      milestones: ["Establish 15k weekend runs (Done)", "Optimize sleep architecture", "Complete peak mileage load cycle"],
      category: "Health & Fitness",
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Objectives & Key Results (OKRs)
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Cascade high-level vision objectives down into actionable, measurable key results.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Add Goal
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {activeGoals.map((goal, idx) => (
          <Card key={idx} className="flex flex-col h-full hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start gap-4 mb-2">
                <Badge variant="secondary">{goal.category}</Badge>
                <span className="text-xs text-zinc-400 font-mono">{goal.timeline}</span>
              </div>
              <CardTitle className="text-base font-bold line-clamp-2 leading-snug">{goal.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-zinc-400">Overall Progress</span>
                  <span className="text-zinc-950 dark:text-zinc-50">{goal.progress}%</span>
                </div>
                <Progress value={goal.progress} />
              </div>

              <div className="space-y-2.5">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">Key Results</span>
                <div className="space-y-1.5 text-xs">
                  {goal.milestones.map((m, i) => (
                    <div key={i} className="flex items-start space-x-2 text-zinc-600 dark:text-zinc-400">
                      <Flag className="h-3 w-3 mt-0.5 text-zinc-400 shrink-0" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button variant="outline" size="sm" className="w-full mt-4 group">
                Open Goal Ledger <ArrowUpRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
