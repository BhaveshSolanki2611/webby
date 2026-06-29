import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { processSteps } from "@/data/services";
import { ArrowRight } from "lucide-react";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="How it works"
          title="From idea to live website in four simple steps"
          subtitle="The hardest part is saying yes to a free demo. We handle the rest."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl glass p-6">
                {/* Connector dot/line on large screens */}
                {i < processSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute right-0 top-10 hidden h-px w-6 translate-x-full bg-gradient-to-r from-primary/50 to-transparent lg:block"
                  />
                )}
                <div className="flex items-center justify-between">
                  <span className="text-aurora text-3xl font-bold font-[family-name:var(--font-display)]">
                    {step.step}
                  </span>
                  <span className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 text-xs text-fg-muted">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 rounded-2xl glass-strong p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h3 className="text-xl font-semibold">Ready to see your website — for free?</h3>
              <p className="mt-1 text-sm text-fg-muted">
                Tell us about your business and we&apos;ll start building your demo this week.
              </p>
            </div>
            <Button href="#contact" size="lg" className="shrink-0">
              Start my free demo <ArrowRight size={18} />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
