import { useNavigationStore } from "../../stores/navigationStore";
import { cn } from "../../lib/utils";

// Page lazy / direct imports
import Dashboard from "../../pages/Dashboard";
import DailyRoutine from "../../pages/DailyRoutine";
import HabitTracker from "../../pages/HabitTracker";
import Goals from "../../pages/Goals";
import Budget from "../../pages/Budget";
import Expense from "../../pages/Expense";
import Income from "../../pages/Income";
import Savings from "../../pages/Savings";
import Investment from "../../pages/Investment";
import Debt from "../../pages/Debt";
import Health from "../../pages/Health";
import CareerStudy from "../../pages/CareerStudy";
import TradingJournal from "../../pages/TradingJournal";
import Notes from "../../pages/Notes";
import Calendar from "../../pages/Calendar";
import Reminders from "../../pages/Reminders";
import Reading from "../../pages/Reading";
import Resources from "../../pages/Resources";
import Projects from "../../pages/Projects";
import YouTubePlanner from "../../pages/YouTubePlanner";
import ContentIdeas from "../../pages/ContentIdeas";
import Reports from "../../pages/Reports";
import Settings from "../../pages/Settings";

export function MainWorkspace() {
  const { activeTab, workspaceBg } = useNavigationStore();

  const renderActivePage = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "daily-routine":
        return <DailyRoutine />;
      case "habit-tracker":
        return <HabitTracker />;
      case "goals":
        return <Goals />;
      case "budget":
        return <Budget />;
      case "expense":
        return <Expense />;
      case "income":
        return <Income />;
      case "savings":
        return <Savings />;
      case "investment":
        return <Investment />;
      case "debt":
        return <Debt />;
      case "health":
        return <Health />;
      case "career-study":
        return <CareerStudy />;
      case "trading-journal":
        return <TradingJournal />;
      case "notes":
        return <Notes />;
      case "calendar":
        return <Calendar />;
      case "reminders":
        return <Reminders />;
      case "reading":
        return <Reading />;
      case "resources":
        return <Resources />;
      case "projects":
        return <Projects />;
      case "youtube-planner":
        return <YouTubePlanner />;
      case "content-ideas":
        return <ContentIdeas />;
      case "reports":
        return <Reports />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <main
      className={cn(
        "relative flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto transition-all dark:bg-[#09090b]",
        {
          "bg-zinc-50/50 dark:bg-[#09090b]": workspaceBg === "none",
          // Radial Peach Sunset Gradient
          "bg-[radial-gradient(circle_at_top_right,_rgba(251,207,232,0.15),_transparent_50%)] bg-zinc-50/40 dark:bg-[#09090b]":
            workspaceBg === "warm-mist",
          // Radial Cyan Aurora Gradient
          "bg-[radial-gradient(circle_at_bottom_left,_rgba(165,243,252,0.15),_transparent_60%)] bg-zinc-50/40 dark:bg-[#09090b]":
            workspaceBg === "cool-aurora",
          // Deep Indigo Royal Gradient
          "bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.08),_transparent_70%)] bg-zinc-50/30 dark:bg-[#09090b]":
            workspaceBg === "royal-glass",
        }
      )}
    >
      {/* Dynamic Rendered Page */}
      <div className="mx-auto w-full max-w-7xl">
        {renderActivePage()}
      </div>
    </main>
  );
}
