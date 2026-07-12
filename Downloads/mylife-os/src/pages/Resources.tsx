import { Link2, Plus, ExternalLink, Tag } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export default function Resources() {
  const assets = [
    { label: "Drizzle Schema references", url: "https://orm.drizzle.team/docs/schemas", desc: "Official specification of types, joins, and declarative syntax models.", category: "Dev Docs" },
    { label: "Figma Spatial Grids guide", url: "https://figma.com/design/grids", desc: "Best-practice layouts for modular padding and responsive column parameters.", category: "UI/UX" },
    { label: "Next.js App router parameters", url: "https://nextjs.org/docs", desc: "In-depth explanations of caching behaviors and route prefetching paradigms.", category: "Next.js" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-zinc-900 dark:text-zinc-50">
            Web Resources
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Save Web links, resources, research URLs, and asset collections with search descriptors.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm">
            <Plus className="mr-1 h-4 w-4" /> Save Link
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {assets.map((ast, idx) => (
          <Card key={idx} className="group hover:border-zinc-300 dark:hover:border-zinc-700 transition-all flex flex-col justify-between">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center mb-2">
                <Badge variant="secondary">{ast.category}</Badge>
                <Link2 className="h-4 w-4 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors" />
              </div>
              <CardTitle className="text-base font-bold line-clamp-1">{ast.label}</CardTitle>
              <CardDescription className="text-xs line-clamp-2 leading-relaxed mt-1">{ast.desc}</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <a
                href={ast.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 font-sans cursor-pointer"
              >
                Open Resource <ExternalLink className="ml-1 h-3.5 w-3.5" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
