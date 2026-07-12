import { cn } from "../../lib/utils";

interface LoadingProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  fullPage?: boolean;
}

export const Loading = ({ size = "md", className, fullPage = false }: LoadingProps) => {
  const spinner = (
    <svg
      className={cn(
        "animate-spin text-zinc-900 dark:text-zinc-50",
        {
          "h-4 w-4": size === "sm",
          "h-8 w-8": size === "md",
          "h-12 w-12": size === "lg",
          "h-16 w-16": size === "xl",
        },
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
        <div className="flex flex-col items-center space-y-4">
          {spinner}
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tracking-wider">
            SYNCHRONIZING SYSTEM...
          </p>
        </div>
      </div>
    );
  }

  return spinner;
};
