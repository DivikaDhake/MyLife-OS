import { FileText, Plus, Search, Edit3 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export default function Notes() {
  const notes = [
    { title: "Drizzle ORM Schema Migration Strategies", updated: "2 hours ago", category: "Database", snippet: "Use PostgreSQL migration folders to compile schema changes safely using CLI tools..." },
    { title: "SaaS Multi-tenant Data Separation Models", updated: "1 day ago", category: "SaaS Dev", snippet: "Separate tenant structures using row-level security policies or dedicated database instances..." },
    { title: "Breath loop & focus state biometrics", updated: "3 days ago", category: "Health", snippet: "A daily 10-minute session of coherent breathing at 5.5s cycles balances the autonomic nervous system..." },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Knowledge Notes
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            A bidirectional personal knowledge database (Zettelkasten style) for thoughts, summaries, and snippets.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> New Note
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-4">
          <div className="relative">
            <Input placeholder="Search knowledge base..." className="pl-9" />
            <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
          </div>

          <div className="space-y-3">
            {notes.map((note, idx) => (
              <Card key={idx} className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-pointer">
                <CardHeader className="p-4 pb-2">
                  <div className="flex justify-between items-start mb-1">
                    <Badge variant="secondary" className="text-[10px]">{note.category}</Badge>
                    <span className="text-[10px] text-zinc-400 font-mono">{note.updated}</span>
                  </div>
                  <CardTitle className="text-sm font-bold leading-snug">{note.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-xs text-zinc-400 line-clamp-2">{note.snippet}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="lg:col-span-2 flex flex-col min-h-[450px]">
          <CardHeader className="border-b border-zinc-100 dark:border-zinc-900 p-6">
            <div className="flex justify-between items-center">
              <Badge variant="success">Database</Badge>
              <Button size="sm" variant="ghost">
                <Edit3 className="mr-1.5 h-4 w-4" /> Edit Draft
              </Button>
            </div>
            <CardTitle className="text-lg font-bold mt-2">Drizzle ORM Schema Migration Strategies</CardTitle>
            <CardDescription className="text-xs mt-1">Last edited 2 hours ago by System Administrator</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 p-6 font-sans text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 space-y-4">
            <p>
              When scaling Postgres databases, utilizing declarative schema mappers such as **Drizzle ORM** ensures that the TypeScript entities remain the absolute source of truth.
            </p>
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-50">Primary Guidelines:</h4>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>Always compile schema outputs into SQL files (e.g. via drizzle-kit).</li>
              <li>Validate SQL schemas through CI/CD dry runs against clean ephemeral docker images.</li>
              <li>Avoid modifying database column states manually outside of ORM migrations.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
