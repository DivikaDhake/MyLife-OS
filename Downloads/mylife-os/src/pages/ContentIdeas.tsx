import { Lightbulb, Plus, Star, ArrowUpRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function ContentIdeas() {
  const ideas = [
    { title: "Why Drizzle ORM is completely replacing raw SQL in Node", votes: 24, channel: "X / Twitter", status: "Validated" },
    { title: "SaaS Database separation models: Postgres schemas vs separate containers", votes: 42, channel: "Substack Newsletter", status: "Drafting" },
    { title: "Coherent breathing patterns for high stress developers", votes: 12, channel: "LinkedIn Article", status: "Ideation" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Content Studio
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Brainstorm, categorize, and prioritize creative hooks, post drafts, and cross-platform publishing calendars.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Create Draft
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ideas.map((idea, idx) => (
          <Card key={idx} className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-between">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center mb-2">
                <Badge variant="secondary">{idea.channel}</Badge>
                <Badge variant={idea.status === "Validated" ? "success" : idea.status === "Drafting" ? "info" : "default"}>
                  {idea.status}
                </Badge>
              </div>
              <CardTitle className="text-base font-bold leading-snug">{idea.title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 flex justify-between items-center text-xs text-zinc-400">
              <span className="flex items-center"><Star className="h-4 w-4 mr-1 text-amber-500 fill-current" /> Priority Score: {idea.votes}</span>
              <Button size="sm" variant="ghost" className="h-7 px-2">
                Develop <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
