import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Adds an aurora hover glow + lift. */
  interactive?: boolean;
}

export function GlassCard({ className, interactive, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl glass p-6",
        interactive &&
          "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-line-strong",
        className,
      )}
      {...props}
    >
      {interactive && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      {children}
    </div>
  );
}
