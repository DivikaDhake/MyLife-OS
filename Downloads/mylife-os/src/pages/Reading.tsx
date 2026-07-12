import { BookOpen, Plus, Sparkles, CheckCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Progress } from "../components/ui/Progress";

export default function Reading() {
  const shelf = [
    { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", progress: 62, status: "Active" },
    { title: "The Sovereign Individual", author: "James Dale Davidson", progress: 100, status: "Completed" },
    { title: "Zero to One", author: "Peter Thiel", progress: 0, status: "To Read" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Reading Ledger
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Track reading pipelines, catalog highlight databases, and maintain summaries of books.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Add Book
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shelf.map((book, idx) => (
          <Card key={idx} className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
            <CardHeader className="pb-3 flex flex-row items-start justify-between space-y-0">
              <div className="max-w-[80%]">
                <CardTitle className="text-base font-bold truncate">{book.title}</CardTitle>
                <CardDescription className="text-xs">by {book.author}</CardDescription>
              </div>
              <Badge variant={book.status === "Completed" ? "success" : book.status === "Active" ? "info" : "secondary"}>
                {book.status}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-500">Read Progress</span>
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">{book.progress}%</span>
                </div>
                <Progress value={book.progress} />
              </div>
              {book.status === "Active" ? (
                <Button size="sm" variant="outline" className="w-full">
                  Update Page Bookmarks
                </Button>
              ) : book.status === "Completed" ? (
                <div className="text-xs text-emerald-600 font-medium flex items-center justify-center p-2 rounded bg-emerald-50/50 dark:bg-emerald-950/20">
                  <CheckCircle className="h-4 w-4 mr-1" /> Notes Audited Successfully
                </div>
              ) : (
                <Button size="sm" variant="outline" className="w-full">
                  Begin Reading Block
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
