export type ActiveTab =
  | "dashboard"
  | "daily-routine"
  | "habit-tracker"
  | "goals"
  | "budget"
  | "expense"
  | "income"
  | "savings"
  | "investment"
  | "debt"
  | "health"
  | "career-study"
  | "trading-journal"
  | "notes"
  | "calendar"
  | "reminders"
  | "reading"
  | "resources"
  | "projects"
  | "youtube-planner"
  | "content-ideas"
  | "reports"
  | "settings";

export interface NavigationItem {
  id: ActiveTab;
  label: string;
  category: "core" | "financial" | "productivity" | "growth" | "media_admin";
  iconName: string; // Resolves to LucideIcon dynamic names
  description: string;
}
