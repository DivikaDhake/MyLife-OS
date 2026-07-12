import { Settings as SettingsIcon, Image, RefreshCw, Trash2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { useNavigationStore } from "../stores/navigationStore";

export default function Settings() {
  const { workspaceBg, setWorkspaceBg } = useNavigationStore();

  const backgrounds = [
    { id: "none", name: "Default Minimalist", desc: "No complex styling, maximum battery life and contrast focus." },
    { id: "warm-mist", name: "Sunset Blush (Warm Mist)", desc: "A cozy, ambient peach-rose flow that inspires creative flow." },
    { id: "cool-aurora", name: "Misty Aurora (Cool Blue)", desc: "A sleek, calming icy blue twilight that optimizes technical study focus." },
    { id: "royal-glass", name: "Abyssal Space (Royal Glass)", desc: "Deep dark starry glassmorphism tones for intensive late night work." },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
          OS Settings
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Configure visual parameters, toggle workspace backgrounds, or perform database maintenance.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Workspace Background Aesthetics</CardTitle>
              <CardDescription>Adjust the visual background to align with your creative mood.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {backgrounds.map((bg) => (
                  <button
                    key={bg.id}
                    onClick={() => setWorkspaceBg(bg.id as any)}
                    className={`text-left p-4 rounded-xl border transition-all text-sm cursor-pointer ${
                      workspaceBg === bg.id
                        ? "border-zinc-900 ring-2 ring-zinc-950 dark:border-white dark:ring-white bg-zinc-50 dark:bg-zinc-900/60"
                        : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700 bg-white dark:bg-zinc-950/20"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-zinc-900 dark:text-zinc-50">{bg.name}</span>
                      {workspaceBg === bg.id && <Badge variant="success">Active</Badge>}
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{bg.desc}</p>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System & Memory Admin</CardTitle>
              <CardDescription>Hard reset system data.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-zinc-500 leading-relaxed">
                Clearing local memory instantly resets all habit streaks, goals check-ins, and transaction ledger lists back to factory foundations.
              </p>
              <Button variant="destructive" size="sm" className="w-full">
                <Trash2 className="mr-1.5 h-4 w-4" /> Purge Local Cache
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
