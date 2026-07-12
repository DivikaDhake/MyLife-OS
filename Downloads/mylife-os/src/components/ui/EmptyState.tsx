import * as React from "react";
import { type ReactNode } from "react";
import * as Icons from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "./Button";

interface EmptyStateProps {
  iconName?: keyof typeof Icons;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
  children?: ReactNode;
}

export const EmptyState = ({
  iconName = "FileQuestion",
  title,
  description,
  actionLabel,
  onAction,
  className,
  children,
}: EmptyStateProps) => {
  // Dynamically resolve lucide icon
  const IconComponent = (Icons[iconName] as React.ComponentType<any>) || Icons.FileQuestion;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50/30 dark:bg-zinc-950/10 min-h-[300px]",
        className
      )}
    >
      <div className="rounded-full bg-zinc-100 dark:bg-zinc-900 p-4 mb-4 text-zinc-500 dark:text-zinc-400">
        <IconComponent className="h-8 w-8 stroke-[1.5]" />
      </div>

      <h3 className="font-sans text-base font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
        {title}
      </h3>
      <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mt-1 mb-6 leading-relaxed">
        {description}
      </p>

      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}

      {children}
    </div>
  );
};
