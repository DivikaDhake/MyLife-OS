import { Kanban, Plus, ListTodo, User } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Projects() {
  const tasks = [
    { id: "M1-01", title: "Complete application foundation folders", stage: "Done", priority: "High" },
    { id: "M1-02", title: "Deploy initial preview build to dev container", stage: "In Progress", priority: "High" },
    { id: "M2-01", title: "Establish OAuth state validation structures", stage: "To Do", priority: "Medium" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Project Boards
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Organize complex multi-milestone work packages through lightweight Kanban workflows.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> New Task
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Stages */}
        {["To Do", "In Progress", "Done"].map((stage) => {
          const stageTasks = tasks.filter((t) => t.stage === stage);
          return (
            <div key={stage} className="space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900 pb-2">
                <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{stage}</h4>
                <Badge variant="secondary" className="font-mono">{stageTasks.length}</Badge>
              </div>

              <div className="space-y-3">
                {stageTasks.map((task) => (
                  <Card key={task.id} className="hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors cursor-grab active:cursor-grabbing">
                    <CardHeader className="p-4 pb-2">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] text-zinc-400 font-mono font-bold">{task.id}</span>
                        <Badge variant={task.priority === "High" ? "destructive" : "secondary"} className="text-[9px] py-0">
                          {task.priority}
                        </Badge>
                      </div>
                      <CardTitle className="text-sm font-bold leading-snug">{task.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 flex justify-between items-center text-xs text-zinc-400">
                      <span className="flex items-center"><User className="h-3.5 w-3.5 mr-1" /> Dev Admin</span>
                    </CardContent>
                  </Card>
                ))}

                {stageTasks.length === 0 && (
                  <div className="text-center p-6 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg text-xs text-zinc-400">
                    No active tasks
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
