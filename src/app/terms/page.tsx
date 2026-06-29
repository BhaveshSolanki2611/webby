import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern your use of the Webby website and services.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">Terms of Service</h1>
      <p className="mt-3 text-sm text-fg-faint">Last updated: June 2026</p>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-fg-muted [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-fg [&_a]:text-primary">
        <section className="space-y-3">
          <p>
            These terms govern your use of the {siteConfig.name} website and any services you
            request through it. By contacting us or requesting a demo, you agree to these terms.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Free demo</h2>
          <p>
            Our free demo is provided to help you evaluate working with us. It is offered as-is,
            without obligation on either side. A demo does not constitute a final product and may
            use placeholder content or limited functionality.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Project scope &amp; quotes</h2>
          <p>
            Any paid work is governed by a separate written agreement or quote that defines the
            scope, deliverables, timeline, and price. Quotes are valid for the period stated and
            may change if requirements change.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Ownership</h2>
          <p>
            On full payment for a completed project, ownership of the delivered website code and
            content transfers to you, except for third-party components, libraries, and services
            which remain under their respective licenses.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Acceptable use</h2>
          <p>
            You agree not to misuse this website — including attempting to disrupt it, submit
            malicious content, or use the contact form for spam or unlawful purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Limitation of liability</h2>
          <p>
            To the maximum extent permitted by law, {siteConfig.name} is not liable for indirect
            or consequential damages arising from use of this website. Services are provided with
            reasonable skill and care.
          </p>
        </section>

        <section className="space-y-3">
          <h2>Contact</h2>
          <p>
            Questions about these terms? Email{" "}
            <a href={`mailto:${siteConfig.contact.emailOfficial}`}>
              {siteConfig.contact.emailOfficial}
            </a>
            .
          </p>
        </section>

        <p className="border-t border-line pt-6 text-xs text-fg-faint">
          This document is a general template provided for transparency and should be reviewed by
          a qualified professional before relying on it for legal compliance.
        </p>
      </div>
    </article>
  );
}
