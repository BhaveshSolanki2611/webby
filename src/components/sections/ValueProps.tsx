import { Zap, Code2, Palette, Globe2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/interaction/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";

const props = [
  {
    icon: Zap,
    title: "Demo in days",
    description:
      "No drawn-out sales cycles. See a working prototype of your site ready in a week — completely free.",
  },
  {
    icon: Code2,
    title: "Built by engineers",
    description:
      "A modern stack and enterprise-grade architecture, scalable and secure from day one.",
  },
  {
    icon: Palette,
    title: "Truly custom",
    description:
      "Not a template. A purpose-built website designed around your brand and your customers.",
  },
  {
    icon: Globe2,
    title: "Global by default",
    description:
      "Fast, accessible, and optimised for visitors anywhere in the world — across every device.",
  },
];

export function ValueProps() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why businesses choose us"
          title="Everything you need to look credible online"
          subtitle="A website is the first impression your business makes. We make it count — fast, beautiful, and built to convert."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {props.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.07} className="h-full">
              <SpotlightCard>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 [transform:translateZ(40px)]">
                  <p.icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold [transform:translateZ(25px)]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
