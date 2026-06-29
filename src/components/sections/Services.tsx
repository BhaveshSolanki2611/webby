import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/interaction/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="What we build"
          title="From a simple site to a full web app"
          subtitle="Whatever your business needs to grow online, we design and engineer it end-to-end."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.07} className="h-full">
              <SpotlightCard>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-secondary/15 text-primary ring-1 ring-white/10 [transform:translateZ(40px)]">
                  <s.icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold [transform:translateZ(25px)]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{s.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
