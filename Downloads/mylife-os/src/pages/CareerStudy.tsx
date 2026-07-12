import { GraduationCap, BookOpen, Plus, ExternalLink, Compass } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Progress } from "../components/ui/Progress";

export default function CareerStudy() {
  const tracks = [
    { title: "Distributed System Architecture (Go/gRPC)", source: "Coursera & Manuals", progress: 60, status: "Active study block" },
    { title: "Advanced PostgreSQL Internals & Indexes", source: "PgBooks", progress: 85, status: "Reviewing execution plans" },
    { title: "UI/UX Design Systems & Spatial Rhythms", source: "RefactoringUI", progress: 40, status: "Formulating design tokens" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Career & Upkilling
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Maintain structured curriculums, syllabus logs, and career milestones.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Log Study Track
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {tracks.map((track, idx) => (
            <Card key={idx} className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <CardHeader className="pb-3 flex flex-row items-start justify-between space-y-0">
                <div>
                  <CardTitle className="text-base font-bold">{track.title}</CardTitle>
                  <CardDescription className="text-xs mt-0.5">Source: {track.source}</CardDescription>
                </div>
                <Badge variant={track.progress > 75 ? "success" : "secondary"}>{track.status}</Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-xs font-mono font-bold text-zinc-400">
                  <span>Track Syllabus Progress</span>
                  <span className="text-zinc-900 dark:text-zinc-50">{track.progress}% Done</span>
                </div>
                <Progress value={track.progress} />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Professional Certifications</CardTitle>
              <CardDescription>Target milestones for this calendar year.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center p-3 rounded-lg border border-zinc-100 dark:border-zinc-900">
                <div>
                  <h5 className="text-sm font-semibold">AWS Solution Architect</h5>
                  <span className="text-xs text-zinc-400">Exam target: Sept 15</span>
                </div>
                <Badge variant="warning">In Progress</Badge>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg border border-zinc-100 dark:border-zinc-900">
                <div>
                  <h5 className="text-sm font-semibold">Google UX Design Professional</h5>
                  <span className="text-xs text-zinc-400">Earned in 2025</span>
                </div>
                <Badge variant="success">Completed</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
