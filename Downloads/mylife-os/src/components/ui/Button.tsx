import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-sans font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer rounded-lg",
          {
            // Variants
            "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-indigo-600 dark:text-white dark:hover:bg-indigo-700 shadow-sm":
              variant === "default",
            "bg-zinc-100 text-zinc-900 hover:bg-zinc-200/80 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80":
              variant === "secondary",
            "bg-red-600 text-white hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800":
              variant === "destructive",
            "border border-zinc-200 bg-transparent text-zinc-900 hover:bg-zinc-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900":
              variant === "outline",
            "bg-transparent text-zinc-900 hover:bg-zinc-100 dark:text-slate-200 dark:hover:bg-[#0c0c0e]":
              variant === "ghost",
            "bg-transparent text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-100":
              variant === "link",

            // Sizes
            "h-8 px-3 text-xs": size === "sm",
            "h-10 px-4 text-sm": size === "md",
            "h-12 px-6 text-base": size === "lg",
            "h-10 w-10 p-0": size === "icon",
          },
          className
        )}
        {...props}
      >
        {isLoading && (
          <svg
            className="mr-2 h-4 w-4 animate-spin text-current"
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
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
