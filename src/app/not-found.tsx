import { AuroraBackdrop } from "@/components/three/AuroraBackdrop";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden px-4">
      <AuroraBackdrop />
      <div className="relative z-10 text-center">
        <p className="text-8xl font-bold text-aurora-animated">404</p>
        <h1 className="mt-4 text-2xl font-semibold sm:text-3xl">This page wandered off.</h1>
        <p className="mx-auto mt-3 max-w-md text-fg-muted">
          The link may be broken or the page may have moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-8">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </section>
  );
}
