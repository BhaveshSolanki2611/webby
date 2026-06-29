import { projects } from "@/data/projects";

const techs = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Three.js",
  "AI / RAG",
  "Web3",
  "Vercel",
  "Framer Motion",
  "MongoDB",
];

export function TrustStrip() {
  const liveCount = projects.filter((p) => p.liveUrl).length;

  return (
    <section className="relative border-y border-line bg-bg-elevated/40 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-sm text-fg-muted">
          <span className="font-semibold text-fg">{liveCount}+ live apps shipped</span> across
          AI, blockchain, 3D and full-stack web — built with the tools modern teams trust.
        </p>
      </div>

      {/* Marquee */}
      <div className="relative mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-3">
          {[...techs, ...techs].map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="whitespace-nowrap rounded-full border border-line bg-white/[0.02] px-4 py-2 text-sm text-fg-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
