import { Check, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const demoIncludes = [
  "A live, working demo of your site",
  "Your chosen layout & key features",
  "Demo ready in a week",
  "A walkthrough call — no obligation",
];

const buildIncludes = [
  "Everything in the demo, refined",
  "Full production build & polish",
  "Hosting, domain & SSL setup (client owns domain)",
  "AI, payments, bookings & integrations",
  "Post-launch support & optional care plan",
  "100% ownership of code & content",
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Start free. Pay only when you're impressed."
          subtitle="Free demo first. 50% advance only after you approve a written quote — balance before launch, zero surprises."
        />

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Free demo */}
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-line bg-bg-card/60 p-8">
              <h3 className="text-lg font-semibold">Free Demo</h3>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-bold">₹0 / $0</span>
                <span className="text-sm text-fg-muted">to start</span>
              </div>
              <p className="mt-3 text-sm text-fg-muted">
                See exactly what your website could be — built for real, on us.
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {demoIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check size={18} className="mt-0.5 shrink-0 text-primary" />
                    <span className="text-fg-muted">{item}</span>
                  </li>
                ))}
              </ul>
              <Button href="#contact" variant="secondary" className="mt-8 w-full">
                Get my free demo
              </Button>
            </div>
          </Reveal>

          {/* Custom build (highlighted) */}
          <Reveal delay={0.08}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-primary/40 bg-bg-card p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full aurora-ring opacity-40" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Custom Build</h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary ring-1 ring-primary/30">
                    <Sparkles size={13} /> Most popular
                  </span>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-aurora">Custom quote</span>
                </div>
                <p className="mt-3 text-sm text-fg-muted">
                  Tailored to your scope and features. Transparent, fixed, and agreed
                  before any work begins.
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {buildIncludes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <Check size={18} className="mt-0.5 shrink-0 text-primary" />
                      <span className="text-fg-muted">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button href="#contact" className="mt-8 w-full">
                  Let&apos;s talk
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
