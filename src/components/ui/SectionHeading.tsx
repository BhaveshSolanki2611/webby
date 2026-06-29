import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { AnimatedHeading } from "./AnimatedHeading";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={cn(
              "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-fg-muted",
              align === "center" && "justify-center",
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary glow-cyan" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <AnimatedHeading
        text={title}
        className={cn(
          "mt-4 text-3xl font-semibold leading-[1.08] sm:text-4xl md:text-[2.75rem]",
          align === "center" ? "justify-center" : "justify-start",
        )}
      />
      {subtitle && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-base leading-relaxed text-fg-muted sm:text-lg">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
