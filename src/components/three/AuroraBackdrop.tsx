import { cn } from "@/lib/utils";

/**
 * Pure-CSS animated aurora glow. Cheap (no canvas), renders on the server,
 * and respects prefers-reduced-motion via the global stylesheet.
 *
 * Sizes are viewport-width based on mobile (so the blobs stay contained on tall
 * phone screens) and the whole layer is dimmed on small screens so hero text
 * stays readable. Desktop keeps the larger, lusher glow.
 */
export function AuroraBackdrop({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden opacity-50 sm:opacity-100",
        className,
      )}
    >
      <div
        className="absolute -top-1/4 left-1/2 h-[70vw] w-[70vw] -translate-x-1/2 rounded-full animate-pulse-glow sm:h-[60vmax] sm:w-[60vmax] sm:-top-1/3"
        style={{
          background:
            "radial-gradient(circle at center, rgba(79,124,255,0.30), rgba(79,124,255,0) 60%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute top-1/4 -left-10 h-[55vw] w-[55vw] rounded-full animate-float-slow sm:h-[40vmax] sm:w-[40vmax] sm:-left-20"
        style={{
          background:
            "radial-gradient(circle at center, rgba(34,211,238,0.26), rgba(34,211,238,0) 60%)",
          filter: "blur(50px)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 h-[60vw] w-[60vw] translate-x-1/4 translate-y-1/4 rounded-full animate-pulse-glow sm:h-[45vmax] sm:w-[45vmax]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(168,85,247,0.24), rgba(244,114,182,0) 65%)",
          filter: "blur(60px)",
        }}
      />
    </div>
  );
}
