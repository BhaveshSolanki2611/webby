import Image from "next/image";
import { Github, Linkedin, Triangle, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { team, type TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

function MemberPhoto({ member }: { member: TeamMember }) {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-4 rounded-[2rem] aurora-ring opacity-40" aria-hidden />
      <div className="relative overflow-hidden rounded-3xl border border-line-strong glass">
        <Image
          src={member.image}
          alt={`${member.name}, ${member.role} of Webby`}
          width={520}
          height={620}
          className="h-auto w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/90 to-transparent p-5">
          <p className="text-lg font-semibold">{member.name}</p>
          <p className="text-sm text-primary">{member.role}</p>
        </div>
      </div>
    </div>
  );
}

function MemberInfo({ member }: { member: TeamMember }) {
  const firstName = member.name.split(" ")[0];
  return (
    <div>
      <Reveal>
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-fg-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-primary glow-cyan" />
          {member.focus}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">
          {member.name}
          <span className="mt-1 block text-base font-normal text-primary sm:text-lg">
            {member.role}
          </span>
        </h3>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-5 text-base leading-relaxed text-fg-muted">{member.blurb}</p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-6 flex items-center gap-2 text-sm text-fg-muted">
          <GraduationCap size={18} className="shrink-0 text-primary" />
          {member.education}
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="mt-6 flex flex-wrap gap-2">
          {member.skills.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>
      </Reveal>

      {member.links && (member.links.linkedin || member.links.github || member.links.vercel) && (
        <Reveal delay={0.25}>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {member.links.linkedin && (
              <a
                href={member.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
            {member.links.github && (
              <a
                href={member.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <Github size={16} /> GitHub
              </a>
            )}
            {member.links.vercel && (
              <a
                href={member.links.vercel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                <Triangle size={14} /> Vercel
              </a>
            )}
          </div>
        </Reveal>
      )}
    </div>
  );
}

export function Founder() {
  return (
    <section id="team" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The team"
          title="Meet the people behind Webby"
          subtitle="A small, founder-led team — engineering and operations working hand in hand so your project is built well and run smoothly."
        />

        <div className="mt-16 space-y-20 lg:space-y-28">
          {team.map((member, i) => {
            const reversed = i % 2 === 1;
            return (
              <div
                key={member.name}
                className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14"
              >
                <Reveal className={cn(reversed && "lg:order-2")}>
                  <MemberPhoto member={member} />
                </Reveal>
                <div className={cn(reversed && "lg:order-1")}>
                  <MemberInfo member={member} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
