import { Youtube, Plus, BookOpen, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function YouTubePlanner() {
  const videos = [
    { title: "Building a scalable TypeScript SaaS boilerplate", status: "Scripting", date: "July 24", reach: "Target 10k views" },
    { title: "Martin Kleppmann's DDIA book summary in 15 minutes", status: "In Production", date: "August 2", reach: "Target 25k views" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            YouTube Planner
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Draft stories, map out scripts, draft thumbnail templates, and catalog camera footage assets.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> New Video draft
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {videos.map((vid, idx) => (
          <Card key={idx} className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
            <CardHeader className="pb-3 flex flex-row items-start justify-between space-y-0">
              <div className="max-w-[75%]">
                <CardTitle className="text-base font-bold leading-snug">{vid.title}</CardTitle>
                <CardDescription className="text-xs mt-1">Publish Date: {vid.date}</CardDescription>
              </div>
              <Badge variant={vid.status === "Scripting" ? "warning" : "info"}>{vid.status}</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-zinc-400 font-mono font-bold uppercase">{vid.reach}</p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <BookOpen className="mr-1 h-3.5 w-3.5" /> View Script
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <Clock className="mr-1 h-3.5 w-3.5" /> Storyboard Steps
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
