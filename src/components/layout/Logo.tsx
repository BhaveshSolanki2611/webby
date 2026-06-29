import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden
        className="shrink-0"
      >
        <defs>
          <linearGradient id="webby-logo" x1="0" y1="0" x2="32" y2="32">
            <stop stopColor="#22d3ee" />
            <stop offset="0.4" stopColor="#4f7cff" />
            <stop offset="0.72" stopColor="#a855f7" />
            <stop offset="1" stopColor="#f472b6" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="9" fill="url(#webby-logo)" />
        <path
          d="M7 11.5 L11 21 L14.5 13.5 L18 21 L22 11.5"
          stroke="#06121a"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span className="text-lg font-semibold tracking-tight font-[family-name:var(--font-display)]">
        Webby
      </span>
    </span>
  );
}
