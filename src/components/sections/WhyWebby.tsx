import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/interaction/SpotlightCard";
import { UserCheck, Cpu, Rocket, Globe, Eye, Lock } from "lucide-react";

const reasons = [
  {
    icon: UserCheck,
    title: "Founder-led, not outsourced",
    description:
      "No agency middlemen. The founder & CTO engineers your project personally — your site is in expert hands.",
  },
  {
    icon: Cpu,
    title: "A genuinely modern stack",
    description:
      "React, Next.js, TypeScript, Node.js and PostgreSQL — not WordPress or page builders. Faster, safer, future-proof.",
  },
  {
    icon: Rocket,
    title: "Speed without compromise",
    description:
      "A demo ready in a week, with no shortcuts on quality. Scalable, secure and performant from the first line of code.",
  },
  {
    icon: Globe,
    title: "Global mindset",
    description:
      "Based in New Delhi, building for the world. Performance, accessibility and UX tuned for international audiences.",
  },
  {
    icon: Eye,
    title: "See before you buy",
    description:
      "You get a real, working demo first. No vague mockups, no risk — you decide only once you're impressed.",
  },
  {
    icon: Lock,
    title: "Secure & yours to keep",
    description:
      "Security best-practices baked in, and full ownership of your code and content once the project ships.",
  },
];

export function WhyWebby() {
  return (
    <section id="why" className="relative py-24 sm:py-28">
      {/* Aurora accent line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why Webby"
          title="Built different. Built for you."
          subtitle="The advantages that make Webby the smart choice for your first — or next — website."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.07} className="h-full">
              <SpotlightCard>
                <div className="flex items-center gap-3 [transform:translateZ(30px)]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                    <r.icon size={20} />
                  </span>
                  <h3 className="text-base font-semibold">{r.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-fg-muted">{r.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
