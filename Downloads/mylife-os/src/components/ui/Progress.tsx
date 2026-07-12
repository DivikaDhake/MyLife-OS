import { cn } from "../../lib/utils";

interface ProgressProps {
  value: number; // 0 to 100
  className?: string;
  barClassName?: string;
  size?: "sm" | "md" | "lg";
}

export const Progress = ({ value = 0, className, barClassName, size = "md" }: ProgressProps) => {
  const percent = Math.min(Math.max(value, 0), 100);

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800 transition-all",
        {
          "h-1.5": size === "sm",
          "h-2.5": size === "md",
          "h-4": size === "lg",
        },
        className
      )}
    >
      <div
        className={cn(
          "h-full rounded-full bg-zinc-900 transition-all duration-300 ease-out dark:bg-zinc-50",
          barClassName
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};
